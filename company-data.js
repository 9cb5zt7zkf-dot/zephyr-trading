// ============================================================================
// Zephyr Trading — Company Data Configuration
// ----------------------------------------------------------------------------
// This is the SINGLE SOURCE OF TRUTH for legal, contact and verified-claim
// information shown on the website.
//
// RULE: a field left as `null` (or an empty array) is a clearly marked
// placeholder. The site build treats null/empty as "do not display" —
// it will NOT publish a placeholder phone number, email, statistic,
// certification or project. Fill in a field here with real, confirmed
// information and it will start appearing on the live site automatically
// the next time the site is generated.
//
// Do not put example/illustrative values in the arrays below (verifiedStats,
// verifiedCertifications, verifiedProjects) — only add an entry once it can
// actually be substantiated.
// ============================================================================

module.exports = {
  // ---- Legal identity (set once formal registration/licensing is confirmed) ----
  legalName: null,            // e.g. "Zephyr Trading FZE"
  tradeLicenceNumber: null,
  registeredAddress: null,

  // ---- Office locations (as provided by the business) ----
  offices: {
    dubai: { line: "Business Bay, Dubai, United Arab Emirates" },
    addisAbaba: { line: "Piazza, Addis Ababa, Ethiopia" },
    shenzhen: { line: "Coco Park, Shenzhen, China" },
  },

  // ---- Contact channels — left null until a real, monitored channel exists ----
  phone: null,
  whatsapp: null,
  email: null,

  // ---- Production domain — used for canonical/OG URLs once the site is live
  // at a permanent domain. Left null while served from a platform subdomain. ----
  domain: null,

  // ---- Operating hours, e.g. "Sunday–Thursday, 9:00–18:00 (GST)" ----
  workingHours: null,

  // ---- Social profiles ----
  social: {
    linkedin: null,
    instagram: null,
    x: null,
  },

  // ---- Verified statistics ----
  // Only add an entry once it can be substantiated, e.g.:
  // { value: "5", label: "Years Operating" }
  verifiedStats: [],

  // ---- Verified certifications / licences ----
  // Only add an entry once documentation exists, e.g.:
  // { name: "ISO 9001", issuedBy: "...", reference: "..." }
  verifiedCertifications: [],

  // ---- Verified projects / case studies ----
  // Only add an entry once a client reference or documented delivery
  // record exists. Do not populate with illustrative/example content.
  // { tag: "...", title: "...", detail: "..." }
  verifiedProjects: [],
};
