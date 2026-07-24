// Local smoke test for api/enquiry.js — invokes the handler directly with a
// mock req/res pair, since there is no `vercel dev` server available in this
// environment. Run with: node test/test-enquiry.js
//
// This test intentionally runs with NO integration env vars set, so every
// adapter should report skipped:true. That is the expected, honest baseline
// behaviour — it proves the endpoint never claims a delivery it didn't
// attempt.

const assert = require("assert");
const handler = require("../api/enquiry.js");

function mockRes() {
  const res = {
    statusCode: null,
    body: null,
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.body = payload; return this; },
  };
  return res;
}

const validPayload = {
  enquiryType: "cargo-logistics",
  fullName: "Test Buyer",
  companyName: "Test Buyer Co.",
  email: "buyer@example.com",
  phone: "+971501234567",
  buyerCountry: "United Arab Emirates",
  preferredContact: "Email",
  freightMode: "Ocean",
  cargoType: "Palletized general cargo",
  originLocation: "Shenzhen, China",
  destinationCountry: "United Arab Emirates",
  targetTimeline: "1-3 months",
  agreeTerms: true,
  companyWebsite: "", // honeypot — must stay empty
};

async function run() {
  // 1. Valid submission — should succeed, generate a reference number, and
  //    report every integration as skipped (no env vars configured here).
  {
    const req = { method: "POST", body: validPayload };
    const res = mockRes();
    await handler(req, res);
    assert.strictEqual(res.statusCode, 200, "expected 200 for a valid submission");
    assert.strictEqual(res.body.ok, true);
    assert.ok(/^ZT-\d{8}-[A-Z0-9]{4}$/.test(res.body.referenceNumber), `unexpected reference format: ${res.body.referenceNumber}`);
    Object.values(res.body.delivered).forEach((d) => {
      assert.strictEqual(d.skipped, true, `expected ${d.channel} to be skipped with no env vars set, got ${JSON.stringify(d)}`);
    });
    console.log("PASS: valid submission ->", res.body.referenceNumber, "all channels honestly reported as skipped");
  }

  // 2. Missing required field — should fail validation with a 400 and a
  //    specific error message, not a generic failure.
  {
    const req = { method: "POST", body: { ...validPayload, email: undefined } };
    const res = mockRes();
    await handler(req, res);
    assert.strictEqual(res.statusCode, 400);
    assert.strictEqual(res.body.ok, false);
    assert.ok(res.body.errors.some((e) => /email/i.test(e)), `expected an email-related error, got ${JSON.stringify(res.body.errors)}`);
    console.log("PASS: missing required field rejected ->", res.body.errors);
  }

  // 3. Honeypot filled in — should return a generic 200 with no reference
  //    number and no delivery attempted (silent bot drop).
  {
    const req = { method: "POST", body: { ...validPayload, companyWebsite: "http://spam.example" } };
    const res = mockRes();
    await handler(req, res);
    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.body.referenceNumber, null);
    assert.deepStrictEqual(res.body.delivered, {});
    console.log("PASS: honeypot submission silently dropped");
  }

  // 4. Wrong HTTP method — should be rejected.
  {
    const req = { method: "GET", body: {} };
    const res = mockRes();
    await handler(req, res);
    assert.strictEqual(res.statusCode, 405);
    console.log("PASS: GET method rejected with 405");
  }

  // 5. Conditional field requiredness — Ethiopia export type requires its
  //    category-specific sub-fields to be honored (e.g. coffee sub-fields
  //    are optional, but the common ethiopiaVolume field is required).
  {
    const req = {
      method: "POST",
      body: {
        ...validPayload,
        enquiryType: "ethiopia-export-product",
        freightMode: undefined, cargoType: undefined, originLocation: undefined,
        ethiopiaProductCategory: "Coffee",
        // ethiopiaVolume intentionally omitted -> should fail
      },
    };
    const res = mockRes();
    await handler(req, res);
    assert.strictEqual(res.statusCode, 400);
    assert.ok(res.body.errors.some((e) => /volume/i.test(e)), `expected a volume-related error, got ${JSON.stringify(res.body.errors)}`);
    console.log("PASS: conditional required field (ethiopiaVolume) enforced ->", res.body.errors);
  }

  console.log("\nAll test-enquiry.js checks passed.");
}

run().catch((err) => {
  console.error("TEST FAILURE:", err);
  process.exit(1);
});
