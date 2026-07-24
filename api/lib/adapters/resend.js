// Resend adapter — sends (1) a structured notification to the sales team and
// (2) a plain confirmation to the customer. Uses global fetch (Node 18+ /
// Vercel default runtime) against Resend's HTTP API directly — no SDK
// dependency required.
//
// Required env vars:
//   RESEND_API_KEY     — Resend API key (re_...)
//   RESEND_FROM_EMAIL   — a sender address on a domain verified in Resend
//   SALES_TEAM_EMAIL    — inbox that receives new enquiry notifications
//
// Until all three are set this adapter no-ops and reports itself as skipped
// rather than pretending to have sent anything.

function escapeHtml(str) {
  return String(str ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderFieldRows(payload) {
  const skip = new Set(["attachments", "companyWebsite"]);
  return Object.keys(payload)
    .filter((k) => !skip.has(k) && payload[k] !== undefined && payload[k] !== "" && payload[k] !== null)
    .map((k) => `<tr><td style="padding:4px 10px;color:#7a786f;font-family:monospace;font-size:12px;">${escapeHtml(k)}</td><td style="padding:4px 10px;">${escapeHtml(Array.isArray(payload[k]) ? payload[k].join(", ") : payload[k])}</td></tr>`)
    .join("\n");
}

async function sendViaResend({ apiKey, from, to, subject, html }) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to, subject, html }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(`Resend API error ${res.status}: ${body.message || JSON.stringify(body)}`);
  }
  return body;
}

async function notifySalesTeam(payload, meta) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.SALES_TEAM_EMAIL;
  const missing = [];
  if (!apiKey) missing.push("RESEND_API_KEY");
  if (!from) missing.push("RESEND_FROM_EMAIL");
  if (!to) missing.push("SALES_TEAM_EMAIL");
  if (missing.length) {
    return { channel: "resend_sales_notification", ok: false, skipped: true, reason: `Missing environment variables: ${missing.join(", ")}` };
  }

  const html = `<h2>New trade enquiry — ${escapeHtml(meta.referenceNumber)}</h2>
  <p>Submitted ${escapeHtml(meta.submittedAt)}</p>
  <table cellpadding="0" cellspacing="0">${renderFieldRows(payload)}</table>
  ${(payload.attachments || []).length ? `<p>${payload.attachments.length} attachment(s) included on this submission.</p>` : ""}`;

  try {
    const result = await sendViaResend({
      apiKey, from, to,
      subject: `Trade enquiry ${meta.referenceNumber} — ${payload.companyName || payload.fullName || "New enquiry"}`,
      html,
    });
    return { channel: "resend_sales_notification", ok: true, skipped: false, detail: { id: result.id } };
  } catch (err) {
    return { channel: "resend_sales_notification", ok: false, skipped: false, reason: err.message };
  }
}

async function confirmToCustomer(payload, meta) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const missing = [];
  if (!apiKey) missing.push("RESEND_API_KEY");
  if (!from) missing.push("RESEND_FROM_EMAIL");
  if (!payload.email) missing.push("customer email (not provided)");
  if (missing.length) {
    return { channel: "resend_customer_confirmation", ok: false, skipped: true, reason: `Missing environment variables or data: ${missing.join(", ")}` };
  }

  const html = `<p>Dear ${escapeHtml(payload.fullName || "Sir/Madam")},</p>
  <p>Thank you for submitting a trade requirement to Zephyr Trading. Your reference number is <strong>${escapeHtml(meta.referenceNumber)}</strong>.</p>
  <p>A member of our team will review the details you provided and follow up using your preferred contact method (${escapeHtml(payload.preferredContact || "email")}).</p>
  <p>Please quote reference <strong>${escapeHtml(meta.referenceNumber)}</strong> in any correspondence about this enquiry.</p>
  <p>Zephyr Trading</p>`;

  try {
    const result = await sendViaResend({
      apiKey, from, to: payload.email,
      subject: `Your Zephyr Trading enquiry — reference ${meta.referenceNumber}`,
      html,
    });
    return { channel: "resend_customer_confirmation", ok: true, skipped: false, detail: { id: result.id } };
  } catch (err) {
    return { channel: "resend_customer_confirmation", ok: false, skipped: false, reason: err.message };
  }
}

module.exports = { notifySalesTeam, confirmToCustomer };
