// Zoho CRM adapter — creates a Lead in the configured Zoho CRM module via
// Zoho's REST API v2. No SDK dependency.
//
// Zoho access tokens expire hourly, so this adapter supports two modes:
//   1. Long-running: provide ZOHO_REFRESH_TOKEN + ZOHO_CLIENT_ID +
//      ZOHO_CLIENT_SECRET + ZOHO_ACCOUNTS_URL (e.g. https://accounts.zoho.com)
//      and the adapter exchanges the refresh token for a fresh access token
//      on every call.
//   2. Quick test: provide ZOHO_ACCESS_TOKEN directly (valid ~1 hour) plus
//      ZOHO_API_DOMAIN (e.g. https://www.zohoapis.com).
//
// If neither set of env vars is complete, the adapter no-ops and reports
// itself as skipped — it never fabricates a successful CRM write.

async function getAccessToken() {
  const { ZOHO_REFRESH_TOKEN, ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_ACCOUNTS_URL, ZOHO_ACCESS_TOKEN } = process.env;

  if (ZOHO_REFRESH_TOKEN && ZOHO_CLIENT_ID && ZOHO_CLIENT_SECRET && ZOHO_ACCOUNTS_URL) {
    const params = new URLSearchParams({
      refresh_token: ZOHO_REFRESH_TOKEN,
      client_id: ZOHO_CLIENT_ID,
      client_secret: ZOHO_CLIENT_SECRET,
      grant_type: "refresh_token",
    });
    const res = await fetch(`${ZOHO_ACCOUNTS_URL}/oauth/v2/token`, { method: "POST", body: params });
    const body = await res.json().catch(() => ({}));
    if (!res.ok || !body.access_token) {
      throw new Error(`Zoho token refresh failed: ${body.error || res.status}`);
    }
    return body.access_token;
  }

  if (ZOHO_ACCESS_TOKEN) return ZOHO_ACCESS_TOKEN;

  return null;
}

async function createLead(payload, meta) {
  const apiDomain = process.env.ZOHO_API_DOMAIN;
  const missing = [];
  if (!apiDomain) missing.push("ZOHO_API_DOMAIN");
  const hasRefreshFlow = process.env.ZOHO_REFRESH_TOKEN && process.env.ZOHO_CLIENT_ID && process.env.ZOHO_CLIENT_SECRET && process.env.ZOHO_ACCOUNTS_URL;
  if (!hasRefreshFlow && !process.env.ZOHO_ACCESS_TOKEN) {
    missing.push("either ZOHO_ACCESS_TOKEN, or ZOHO_REFRESH_TOKEN + ZOHO_CLIENT_ID + ZOHO_CLIENT_SECRET + ZOHO_ACCOUNTS_URL");
  }
  if (missing.length) {
    return { channel: "zoho", ok: false, skipped: true, reason: `Missing environment variables: ${missing.join(", ")}` };
  }

  try {
    const accessToken = await getAccessToken();
    if (!accessToken) {
      return { channel: "zoho", ok: false, skipped: true, reason: "Could not obtain a Zoho access token from the provided environment variables" };
    }

    const nameParts = (payload.fullName || "").trim().split(/\s+/);
    const lastName = nameParts.length > 1 ? nameParts.slice(1).join(" ") : (nameParts[0] || "Unknown");
    const firstName = nameParts.length > 1 ? nameParts[0] : "";

    const record = {
      Last_Name: lastName,
      First_Name: firstName,
      Email: payload.email,
      Phone: payload.phone,
      Company: payload.companyName || "Unknown",
      Lead_Source: "Website Trade Enquiry",
      Description: `Reference ${meta.referenceNumber} — ${payload.enquiryType}\n` +
        Object.keys(payload).filter(k => !["attachments", "companyWebsite"].includes(k))
          .map(k => `${k}: ${Array.isArray(payload[k]) ? payload[k].join(", ") : payload[k]}`).join("\n"),
    };

    const res = await fetch(`${apiDomain}/crm/v2/Leads`, {
      method: "POST",
      headers: { Authorization: `Zoho-oauthtoken ${accessToken}`, "Content-Type": "application/json" },
      body: JSON.stringify({ data: [record] }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok || !body.data || body.data[0].status !== "success") {
      throw new Error(`Zoho Leads API error: ${JSON.stringify(body)}`);
    }

    return { channel: "zoho", ok: true, skipped: false, detail: { leadId: body.data[0].details.id } };
  } catch (err) {
    return { channel: "zoho", ok: false, skipped: false, reason: err.message };
  }
}

module.exports = { createLead };
