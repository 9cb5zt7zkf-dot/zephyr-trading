// Generates a human-readable, collision-resistant enquiry reference number,
// e.g. ZT-20260724-4F9K. No external dependencies — uses Node's built-in
// crypto module only (available in the Vercel Node runtime by default).
const crypto = require("crypto");

function generateReference(now) {
  const d = now || new Date();
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  const datePart = `${y}${m}${day}`;

  // 4 chars from a 32-symbol alphabet that excludes visually ambiguous
  // characters (0/O, 1/I/L) so reference numbers are easy to read back over
  // the phone or copy from an email.
  const alphabet = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
  const bytes = crypto.randomBytes(4);
  let suffix = "";
  for (let i = 0; i < 4; i++) {
    suffix += alphabet[bytes[i] % alphabet.length];
  }

  return `ZT-${datePart}-${suffix}`;
}

module.exports = { generateReference };
