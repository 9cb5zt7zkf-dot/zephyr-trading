// Google Sheets adapter — appends one row per enquiry to a configured sheet
// tab, using a Google service account. Authenticates via a hand-signed JWT
// (RS256, using Node's built-in crypto module) exchanged for an OAuth2
// access token — no googleapis/google-auth-library dependency required.
//
// Required env vars:
//   GOOGLE_SERVICE_ACCOUNT_EMAIL        — e.g. zephyr-crm@project.iam.gserviceaccount.com
//   GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY  — the service account's PEM private key
//                                          (paste with literal \n escapes; this
//                                          adapter unescapes them)
//   GOOGLE_SHEET_ID                     — the target spreadsheet ID
//   GOOGLE_SHEET_TAB_NAME                — the tab/sheet name to append rows to
//
// The spreadsheet must be shared with the service account email (Editor
// access) or every append call will fail with a permissions error.

const crypto = require("crypto");

function base64url(input) {
  return Buffer.from(input).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function getAccessToken(clientEmail, privateKeyRaw) {
  const privateKey = privateKeyRaw.replace(/\\n/g, "\n");
  const header = { alg: "RS256", typ: "JWT" };
  const nowSec = Math.floor(new Date().getTime() / 1000);
  const claimSet = {
    iss: clientEmail,
    scope: "https://www.googleapis.com/auth/spreadsheets",
    aud: "https://oauth2.googleapis.com/token",
    exp: nowSec + 3600,
    iat: nowSec,
  };
  const unsigned = `${base64url(JSON.stringify(header))}.${base64url(JSON.stringify(claimSet))}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(unsigned);
  signer.end();
  const signature = signer.sign(privateKey).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const jwt = `${unsigned}.${signature}`;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: jwt }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || !body.access_token) {
    throw new Error(`Google token exchange failed: ${body.error_description || body.error || res.status}`);
  }
  return body.access_token;
}

async function appendRow(payload, meta) {
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY;
  const sheetId = process.env.GOOGLE_SHEET_ID;
  const tabName = process.env.GOOGLE_SHEET_TAB_NAME;
  const missing = [];
  if (!clientEmail) missing.push("GOOGLE_SERVICE_ACCOUNT_EMAIL");
  if (!privateKey) missing.push("GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY");
  if (!sheetId) missing.push("GOOGLE_SHEET_ID");
  if (!tabName) missing.push("GOOGLE_SHEET_TAB_NAME");
  if (missing.length) {
    return { channel: "google_sheets", ok: false, skipped: true, reason: `Missing environment variables: ${missing.join(", ")}` };
  }

  try {
    const accessToken = await getAccessToken(clientEmail, privateKey);
    const row = [
      meta.submittedAt,
      meta.referenceNumber,
      payload.enquiryType || "",
      payload.fullName || "",
      payload.companyName || "",
      payload.email || "",
      payload.phone || "",
      payload.buyerCountry || "",
      payload.destinationCountry || "",
      payload.targetTimeline || "",
      payload.budgetRange || "",
      payload.additionalNotes || "",
    ];

    const range = `${tabName}!A:L`;
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${encodeURIComponent(range)}:append?valueInputOption=USER_ENTERED`;
    const res = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
      body: JSON.stringify({ values: [row] }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(`Sheets append error ${res.status}: ${body.error ? body.error.message : JSON.stringify(body)}`);
    }

    return { channel: "google_sheets", ok: true, skipped: false, detail: { updatedRange: body.updates ? body.updates.updatedRange : null } };
  } catch (err) {
    return { channel: "google_sheets", ok: false, skipped: false, reason: err.message };
  }
}

module.exports = { appendRow };
