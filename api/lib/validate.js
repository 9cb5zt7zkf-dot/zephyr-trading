// Server-side validation for the trade enquiry submission. This is the
// authoritative check — the client wizard also validates for a good UX, but
// nothing reaches an integration or a log entry unless it passes here too.
const {
  ENQUIRY_TYPES,
  BUYER_FIELDS,
  CONDITIONAL_FIELDS,
  COMMON_REQUIREMENT_FIELDS,
  CONFIRMATION_FIELDS,
  ATTACHMENT_LIMITS,
  HONEYPOT_FIELD,
} = require("../../enquiry-schema.js");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_TYPE_SLUGS = ENQUIRY_TYPES.map((t) => t.slug);

function isBlank(v) {
  return v === undefined || v === null || (typeof v === "string" && v.trim() === "");
}

function validateFieldValue(field, value) {
  if (field.required && isBlank(value)) {
    return `${field.label} is required.`;
  }
  if (isBlank(value)) return null; // optional and empty — fine

  if (field.type === "select" && field.options && !field.options.includes(value)) {
    return `${field.label} has an invalid value.`;
  }
  if (field.type === "multiselect" && field.options) {
    const values = Array.isArray(value) ? value : [value];
    for (const v of values) {
      if (!field.options.includes(v)) return `${field.label} has an invalid value.`;
    }
  }
  if (field.type === "checkbox" && field.required && value !== true) {
    return `${field.label} must be accepted.`;
  }
  return null;
}

function validateEnquiry(body) {
  const errors = [];

  if (!body || typeof body !== "object") {
    return { valid: false, errors: ["Malformed submission."], honeypotTripped: false };
  }

  // Honeypot: a real visitor never sees or fills this field. A non-empty
  // value means a bot filled every field on the page including hidden ones.
  const honeypotTripped = !isBlank(body[HONEYPOT_FIELD]);

  const enquiryType = body.enquiryType;
  if (!VALID_TYPE_SLUGS.includes(enquiryType)) {
    errors.push("A valid enquiry type must be selected.");
  }

  for (const field of BUYER_FIELDS) {
    const msg = validateFieldValue(field, body[field.name]);
    if (msg) errors.push(msg);
  }
  if (!isBlank(body.email) && !EMAIL_RE.test(body.email)) {
    errors.push("Email address is not valid.");
  }

  const conditional = CONDITIONAL_FIELDS[enquiryType] || [];
  for (const field of conditional) {
    // showIf fields are only required when their trigger condition matches —
    // mirrors the client-side conditional display logic.
    if (field.showIf) {
      const triggerValue = body[field.showIf.field];
      if (triggerValue !== field.showIf.equals) continue;
    }
    const msg = validateFieldValue(field, body[field.name]);
    if (msg) errors.push(msg);
  }

  for (const field of COMMON_REQUIREMENT_FIELDS) {
    const msg = validateFieldValue(field, body[field.name]);
    if (msg) errors.push(msg);
  }

  for (const field of CONFIRMATION_FIELDS) {
    const msg = validateFieldValue(field, body[field.name]);
    if (msg) errors.push(msg);
  }

  // Attachments — optional, but if present must respect size/type limits.
  const attachments = Array.isArray(body.attachments) ? body.attachments : [];
  if (attachments.length > ATTACHMENT_LIMITS.maxFiles) {
    errors.push(`No more than ${ATTACHMENT_LIMITS.maxFiles} files may be attached.`);
  }
  let totalBytes = 0;
  for (const file of attachments) {
    if (!file || typeof file.dataBase64 !== "string" || typeof file.name !== "string") {
      errors.push("One or more attachments is malformed.");
      continue;
    }
    const ext = "." + (file.name.split(".").pop() || "").toLowerCase();
    if (!ATTACHMENT_LIMITS.acceptedTypes.includes(ext)) {
      errors.push(`File type ${ext} is not accepted.`);
    }
    const approxBytes = Math.floor(file.dataBase64.length * 0.75);
    if (approxBytes > ATTACHMENT_LIMITS.maxFileBytes) {
      errors.push(`${file.name} exceeds the ${ATTACHMENT_LIMITS.maxFileBytes / (1024 * 1024)}MB per-file limit.`);
    }
    totalBytes += approxBytes;
  }
  if (totalBytes > ATTACHMENT_LIMITS.maxTotalBytes) {
    errors.push(`Total attachment size exceeds ${ATTACHMENT_LIMITS.maxTotalBytes / (1024 * 1024)}MB.`);
  }

  return { valid: errors.length === 0, errors, honeypotTripped };
}

module.exports = { validateEnquiry };
