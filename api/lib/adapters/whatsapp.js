// WhatsApp adapter — notifies the sales team's WhatsApp number via the Meta
// WhatsApp Cloud API. No SDK dependency.
//
// Required env vars:
//   WHATSAPP_ACCESS_TOKEN       — permanent or long-lived access token for the app
//   WHATSAPP_PHONE_NUMBER_ID    — the sending number's phone_number_id
//   WHATSAPP_SALES_TEAM_NUMBER  — recipient in E.164 format, e.g. 971501234567
//
// Important limitation, documented honestly rather than glossed over: Meta's
// Cloud API only allows free-form text messages within a 24-hour customer
// service window. Outside that window (e.g. the sales number hasn't messaged
// the business account recently), Meta requires a pre-approved message
// template. This adapter sends a free-form text by default; if delivery
// fails with a template-required error, the response will surface that
// reason rather than silently succeeding.
async function notifySalesTeam(payload, meta) {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const toNumber = process.env.WHATSAPP_SALES_TEAM_NUMBER;
  const missing = [];
  if (!token) missing.push("WHATSAPP_ACCESS_TOKEN");
  if (!phoneNumberId) missing.push("WHATSAPP_PHONE_NUMBER_ID");
  if (!toNumber) missing.push("WHATSAPP_SALES_TEAM_NUMBER");
  if (missing.length) {
    return { channel: "whatsapp", ok: false, skipped: true, reason: `Missing environment variables: ${missing.join(", ")}` };
  }

  const text = `New trade enquiry ${meta.referenceNumber}\n` +
    `Type: ${payload.enquiryType}\n` +
    `From: ${payload.fullName || ""} (${payload.companyName || "no company given"})\n` +
    `Contact: ${payload.phone || ""} / ${payload.email || ""}\n` +
    `Destination: ${payload.destinationCountry || "-"}  Timeline: ${payload.targetTimeline || "-"}`;

  try {
    const res = await fetch(`https://graph.facebook.com/v19.0/${phoneNumberId}/messages`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: toNumber,
        type: "text",
        text: { body: text },
      }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(`WhatsApp API error ${res.status}: ${body.error ? body.error.message : JSON.stringify(body)}`);
    }
    return { channel: "whatsapp", ok: true, skipped: false, detail: { messageId: body.messages && body.messages[0] && body.messages[0].id } };
  } catch (err) {
    return { channel: "whatsapp", ok: false, skipped: false, reason: err.message };
  }
}

module.exports = { notifySalesTeam };
