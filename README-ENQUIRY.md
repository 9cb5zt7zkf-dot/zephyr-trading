# Trade Enquiry & Quotation System

This replaces the old single-step contact form with a 4-step wizard
(Enquiry Type → Buyer Details → Requirement Details → Confirmation) backed
by a real Vercel serverless API. This document is deliberately explicit
about what is live today versus what needs your credentials to activate,
per the "do not pretend it's functional" requirement this was built to.

## What works right now, with zero configuration

- The 4-step front-end wizard (`contact.html` + `js/enquiry-wizard.js`),
  including all 9 enquiry types and their conditional fields, file
  attachment (up to 5 files / 4MB each / 8MB total, base64-encoded), and a
  review-and-confirm step.
- Full server-side validation (`api/lib/validate.js`) — every required
  field, conditional-field requirement, email format, attachment type and
  size is checked again on the server, not just in the browser.
- Spam protection via a hidden honeypot field — bot submissions that fill
  every field (including hidden ones) are silently dropped before any
  processing happens.
- A unique, human-readable reference number per submission (e.g.
  `ZT-20260724-4F9K`), generated with Node's built-in `crypto` module.
- Every valid, non-spam submission is logged in full to the function's
  console output (`console.log("ZEPHYR_TRADE_ENQUIRY", ...)`), visible in
  Vercel's function logs. This is the baseline durable record even before
  any CRM/email/spreadsheet integration is switched on.
- An honest `delivered` status object in the API response, which the
  front-end renders in a collapsed "Delivery status (technical)" panel on
  the confirmation screen — so you (and anyone testing the form) can see
  exactly which channels actually fired.

## What requires your credentials to activate

Nothing below happens until the matching environment variables are set.
Until then, each integration reports itself as `skipped` with the specific
missing variable names — it never claims a delivery that didn't happen.

| Integration | What it does | Required env vars |
|---|---|---|
| Resend (sales notification) | Emails your sales team every new enquiry | `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `SALES_TEAM_EMAIL` |
| Resend (customer confirmation) | Emails the customer their reference number | `RESEND_API_KEY`, `RESEND_FROM_EMAIL` |
| HubSpot | Upserts a contact by email + attaches a note with the full enquiry | `HUBSPOT_ACCESS_TOKEN` |
| Zoho CRM | Creates a Lead with the full enquiry in the description | `ZOHO_ACCESS_TOKEN` + `ZOHO_API_DOMAIN`, **or** `ZOHO_REFRESH_TOKEN` + `ZOHO_CLIENT_ID` + `ZOHO_CLIENT_SECRET` + `ZOHO_ACCOUNTS_URL` |
| Google Sheets | Appends one row per enquiry to a sheet tab | `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY`, `GOOGLE_SHEET_ID`, `GOOGLE_SHEET_TAB_NAME` |
| WhatsApp | Sends a text message to your sales WhatsApp number | `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_SALES_TEAM_NUMBER` |

Full variable descriptions and where to get each value are in
`.env.example`.

### Setup notes per integration

- **Resend**: create an account, verify a sending domain, generate an API
  key. `RESEND_FROM_EMAIL` must be on that verified domain.
- **HubSpot**: create a Private App in your HubSpot account with
  `crm.objects.contacts.write` and `crm.objects.notes.write` scopes; use its
  access token.
- **Zoho CRM**: access tokens expire hourly. For anything beyond quick
  testing, set up a Zoho API console client and use the refresh-token flow
  (Option B in `.env.example`) so the adapter refreshes tokens
  automatically on every request.
- **Google Sheets**: create a Google Cloud service account, generate a JSON
  key, then **share the target spreadsheet with the service account's email
  address** (Editor access) — this step is easy to miss and the append call
  will fail with a permissions error until it's done.
- **WhatsApp**: uses Meta's Cloud API. Note the 24-hour customer-service
  window limitation documented in `api/lib/adapters/whatsapp.js` — outside
  that window Meta requires a pre-approved message template rather than a
  free-form text message.

## Known limitations, stated honestly

- **No persistent database.** The "CRM-ready storage" today is the Vercel
  function log line per submission. If you need a queryable record beyond
  Google Sheets/HubSpot/Zoho, add a real database (Postgres, etc.) — this
  was intentionally kept out of scope since it wasn't in the original
  integration list.
- **No rate limiting beyond the honeypot.** Vercel functions are stateless
  between invocations, so a proper rate limiter needs an external store
  (e.g. Upstash Redis). Not implemented here — flagging it rather than
  pretending the honeypot alone stops determined abuse.
- **Attachments are inline, not blob-stored.** Files are base64-encoded and
  passed through to Resend as email attachments. There is no separate file
  storage (S3/Vercel Blob) — if a submission's total attachments exceed the
  8MB cap, it's rejected client- and server-side with a specific error
  rather than silently dropping files.
- **WhatsApp session window**: see above — first-contact messages outside
  the 24-hour window need a template, which isn't provisioned here.

## Testing without a live Vercel deployment

There is no `vercel dev` available in this environment, so the handler was
tested directly:

```
node test/test-enquiry.js
```

This invokes `api/enquiry.js` with mock request/response objects and checks:
validation errors are specific and correct, the honeypot silently drops
spam, conditional required fields (e.g. Ethiopian export volume) are
enforced, and — with no environment variables set — every integration
honestly reports `skipped: true`.

For a full manual click-through of the wizard against the real handler:

```
npm run dev:local
# then open http://localhost:8934/contact.html
```

`test/local-server.js` is a small throwaway static file server + API mount
for local testing only — it is not part of the deployed site.

## Deploying

No `npm install` step is required — every adapter uses global `fetch` and
Node's built-in `crypto`, so there are zero npm dependencies. On Vercel:

1. Push this repo to GitHub (as before) and let Vercel auto-deploy, or run
   `vercel deploy` from this folder.
2. Add whichever environment variables you want active under Vercel →
   Project Settings → Environment Variables (see table above).
3. Redeploy after adding/changing environment variables — Vercel functions
   only pick up new env vars on the next deployment.
4. Re-run `node generate.js` any time `enquiry-schema.js`, `data.js`, or
   `templates.js` change, then commit the regenerated HTML/CSS/JS output
   along with the source files.
