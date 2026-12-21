import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { emptyEnquiry, submitEnquiry, toFormData, validateEnquiry } from "../src/lib/enquiry.ts";

const valid = {
  ...emptyEnquiry,
  name: "Thandi van der Merwe",
  email: "thandi@example.co.za",
  service: "Website Development & Maintenance",
  description: "We need a new website for our bakery.",
};

const realFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = realFetch; });

test("accepts an enquiry with only the required fields", () => {
  assert.deepEqual(validateEnquiry(valid), {});
});

test("reports every missing required field", () => {
  assert.deepEqual(Object.keys(validateEnquiry(emptyEnquiry)).sort(), ["description", "email", "name", "service"]);
});

test("treats spaces as empty", () => {
  assert.ok(validateEnquiry({ ...valid, name: "   " }).name);
});

test("rejects malformed emails and phone numbers", () => {
  for (const email of ["thandi", "thandi@", "a b@example.com", "thandi@example"]) assert.ok(validateEnquiry({ ...valid, email }).email, email);
  for (const phone of ["12345", "call me", "+27 66 304 8659 ext"]) assert.ok(validateEnquiry({ ...valid, phone }).phone, phone);
});

test("accepts common South African phone formats", () => {
  for (const phone of ["", "066 304 8659", "+27 66 304 8659", "(011) 123-4567"]) assert.equal(validateEnquiry({ ...valid, phone }).phone, undefined, phone);
});

test("keeps spaces inside names and text", () => {
  const data = toFormData({ ...valid, name: "  Thandi van der Merwe ", description: "Budget < R5 000 and > 3 pages" }, "");
  assert.equal(data.get("name"), "Thandi van der Merwe");
  assert.equal(data.get("Message"), "Budget < R5 000 and > 3 pages");
});

test("passes the spam trap value to Formspree", () => {
  assert.equal(toFormData(valid, "http://spam.example").get("_gotcha"), "http://spam.example");
});

test("reports success, rejection and network failure", async () => {
  globalThis.fetch = async () => new Response("{}", { status: 200 });
  assert.deepEqual(await submitEnquiry(valid, ""), { ok: true });
  for (const status of [422, 429, 500]) {
    globalThis.fetch = async () => new Response("{}", { status });
    assert.equal((await submitEnquiry(valid, "")).ok, false);
  }
  globalThis.fetch = async () => { throw new TypeError("offline"); };
  assert.equal((await submitEnquiry(valid, "")).ok, false);
});
