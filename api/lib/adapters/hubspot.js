// HubSpot adapter — upserts a contact by email and attaches a note with the
// full enquiry detail, using HubSpot's CRM v3 REST API via a private app
// access token. No SDK dependency.
//
// Required env var:
//   HUBSPOT_ACCESS_TOKEN — private app token with crm.objects.contacts.write
//                           and crm.objects.notes.write scopes
//
// Until this is set the adapter no-ops and reports itself as skipped.

async function upsertContact(payload, meta) {
  const token = process.env.HUBSPOT_ACCESS_TOKEN;
  if (!token) {
    return { channel: "hubspot", ok: false, skipped: true, reason: "Missing environment variable: HUBSPOT_ACCESS_TOKEN" };
  }
  if (!payload.email) {
    return { channel: "hubspot", ok: false, skipped: true, reason: "No customer email on this submission" };
  }

  const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
  const nameParts = (payload.fullName || "").trim().split(/\s+/);
  const firstname = nameParts[0] || "";
  const lastname = nameParts.slice(1).join(" ");

  try {
    // Search for an existing contact by email first (idempotent upsert).
    const searchRes = await fetch("https://api.hubapi.com/crm/v3/objects/contacts/search", {
      method: "POST", headers,
      body: JSON.stringify({ filterGroups: [{ filters: [{ propertyName: "email", operator: "EQ", value: payload.email }] }] }),
    });
    const searchBody = await searchRes.json().catch(() => ({}));
    if (!searchRes.ok) throw new Error(`HubSpot search error ${searchRes.status}: ${searchBody.message || JSON.stringify(searchBody)}`);

    const existingId = searchBody.results && searchBody.results[0] && searchBody.results[0].id;
    const properties = {
      email: payload.email,
      firstname,
      lastname,
      company: payload.companyName || "",
      phone: payload.phone || "",
      country: payload.buyerCountry || "",
      hs_lead_status: "NEW",
    };

    let contactId = existingId;
    if (existingId) {
      const updateRes = await fetch(`https://api.hubapi.com/crm/v3/objects/contacts/${existingId}`, {
        method: "PATCH", headers, body: JSON.stringify({ properties }),
      });
      if (!updateRes.ok) throw new Error(`HubSpot update error ${updateRes.status}`);
    } else {
      const createRes = await fetch("https://api.hubapi.com/crm/v3/objects/contacts", {
        method: "POST", headers, body: JSON.stringify({ properties }),
      });
      const createBody = await createRes.json().catch(() => ({}));
      if (!createRes.ok) throw new Error(`HubSpot create error ${createRes.status}: ${createBody.message || JSON.stringify(createBody)}`);
      contactId = createBody.id;
    }

    // Attach a note with the full enquiry payload for the sales team.
    const noteBody = `Trade enquiry ${meta.referenceNumber} (${payload.enquiryType})\n\n` +
      Object.keys(payload).filter(k => !["attachments", "companyWebsite"].includes(k))
        .map(k => `${k}: ${Array.isArray(payload[k]) ? payload[k].join(", ") : payload[k]}`).join("\n");

    const noteRes = await fetch("https://api.hubapi.com/crm/v3/objects/notes", {
      method: "POST", headers,
      body: JSON.stringify({
        properties: { hs_note_body: noteBody, hs_timestamp: Date.now ? Date.now() : new Date().getTime() },
        associations: contactId ? [{ to: { id: contactId }, types: [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId: 202 }] }] : [],
      }),
    });
    if (!noteRes.ok) {
      // Contact upsert succeeded even if the note failed — report partial success honestly.
      const noteErr = await noteRes.json().catch(() => ({}));
      return { channel: "hubspot", ok: true, skipped: false, detail: { contactId, noteAttached: false, noteError: noteErr.message || noteRes.status } };
    }

    return { channel: "hubspot", ok: true, skipped: false, detail: { contactId, noteAttached: true } };
  } catch (err) {
    return { channel: "hubspot", ok: false, skipped: false, reason: err.message };
  }
}

module.exports = { upsertContact };
