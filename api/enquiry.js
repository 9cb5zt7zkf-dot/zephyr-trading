// POST /api/enquiry
// Vercel serverless function (Node runtime). Zero npm dependencies — uses
// only Node/Vercel built-ins (global fetch, crypto) so `vercel deploy` needs
// no install step for this endpoint to work.
//
// What this endpoint ALWAYS does, with no configuration required:
//   - Validates the submission server-side (api/lib/validate.js)
//   - Rejects invalid/incomplete submissions with specific error messages
//   - Silently drops spam-bot submissions (honeypot field filled in)
//   - Generates a unique reference number (api/lib/reference.js)
//   - Logs the full, validated submission to the function's console output
//     (visible in Vercel's function logs) — this is the baseline
//     "CRM-ready storage" until a real CRM/DB integration is wired up
//
// What it does ONLY if the matching environment variables are set — see
// README-ENQUIRY.md for the full list per integration:
//   - Emails the sales team and the customer via Resend
//   - Upserts a HubSpot contact + note
//   - Creates a Zoho CRM lead
//   - Appends a row to a Google Sheet
//   - Sends a WhatsApp message to the sales team
//
// The response's `delivered` object reports, per channel, whether it was
// attempted, whether it actually succeeded, and — if not — why. The
// front-end wizard renders this honestly rather than claiming universal
// success. This is deliberate: per the project brief, the form must never
// claim an integration worked when it did not run.

const { validateEnquiry } = require("./lib/validate.js");
const { generateReference } = require("./lib/reference.js");
const resend = require("./lib/adapters/resend.js");
const hubspot = require("./lib/adapters/hubspot.js");
const zoho = require("./lib/adapters/zoho.js");
const sheets = require("./lib/adapters/sheets.js");
const whatsapp = require("./lib/adapters/whatsapp.js");
const { HONEYPOT_FIELD } = require("../enquiry-schema.js");

function sanitizeForLog(body) {
  const clone = { ...body };
  if (Array.isArray(clone.attachments)) {
    clone.attachments = clone.attachments.map((f) => ({ name: f && f.name, size: f && f.dataBase64 ? Math.floor(f.dataBase64.length * 0.75) : null }));
  }
  return clone;
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    try { return JSON.parse(req.body); } catch { return null; }
  }
  // Fallback for environments where the body hasn't been pre-parsed
  // (e.g. the local test harness) — read the raw stream.
  return new Promise((resolve) => {
    let data = "";
    req.on("data", (chunk) => { data += chunk; });
    req.on("end", () => {
      try { resolve(JSON.parse(data || "{}")); } catch { resolve(null); }
    });
    req.on("error", () => resolve(null));
  });
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, errors: ["Method not allowed. Use POST."] });
    return;
  }

  const body = await readJsonBody(req);
  if (!body) {
    res.status(400).json({ ok: false, errors: ["Request body could not be parsed as JSON."] });
    return;
  }

  const { valid, errors, honeypotTripped } = validateEnquiry(body);

  if (honeypotTripped) {
    // Deliberately vague, low-cost response for bots: no processing, no
    // integration calls, no log entry naming this as spam (avoids tipping
    // off scripted attackers), but also no fabricated reference number or
    // delivery claims are made — this path never runs the real pipeline.
    res.status(200).json({ ok: true, referenceNumber: null, delivered: {} });
    return;
  }

  if (!valid) {
    res.status(400).json({ ok: false, errors });
    return;
  }

  const referenceNumber = generateReference();
  const submittedAt = new Date().toISOString();
  const meta = { referenceNumber, submittedAt };

  // Baseline durable record: always happens, regardless of which optional
  // integrations are configured. Visible in Vercel's function logs.
  console.log("ZEPHYR_TRADE_ENQUIRY", JSON.stringify({ referenceNumber, submittedAt, enquiry: sanitizeForLog(body) }));

  const [
    resendSales, resendCustomer, hubspotResult, zohoResult, sheetsResult, whatsappResult,
  ] = await Promise.allSettled([
    resend.notifySalesTeam(body, meta),
    resend.confirmToCustomer(body, meta),
    hubspot.upsertContact(body, meta),
    zoho.createLead(body, meta),
    sheets.appendRow(body, meta),
    whatsapp.notifySalesTeam(body, meta),
  ]);

  function unwrap(settled, channelName) {
    if (settled.status === "fulfilled") return settled.value;
    return { channel: channelName, ok: false, skipped: false, reason: settled.reason ? String(settled.reason.message || settled.reason) : "Unknown error" };
  }

  const delivered = {
    salesEmail: unwrap(resendSales, "resend_sales_notification"),
    customerEmail: unwrap(resendCustomer, "resend_customer_confirmation"),
    hubspot: unwrap(hubspotResult, "hubspot"),
    zoho: unwrap(zohoResult, "zoho"),
    googleSheets: unwrap(sheetsResult, "google_sheets"),
    whatsapp: unwrap(whatsappResult, "whatsapp"),
  };

  res.status(200).json({ ok: true, referenceNumber, submittedAt, delivered });
};
