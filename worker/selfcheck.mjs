// Validator self-check: node worker/selfcheck.mjs (Node reads the .ts files directly).
import assert from "node:assert/strict";
import { validate } from "./schema.ts";
import { quoteMessage } from "../src/lib/quote.ts";

const good = { name: "Ali Khan", phone: "0321-8425777", city: "lahore", property: "home", bill: 45000, billMode: "rs", message: "Roof is flat.", website: "", elapsed: 9000 };
const bad = (patch) => validate({ ...good, ...patch });

const ok = validate(good);
assert.equal(ok.ok, true, "good lead passes");
assert.equal(ok.data.phone, "03218425777", "phone is cleaned");
assert.equal(validate({ name: "Ali Khan", phone: "+92 321 8425777", city: "sargodha", property: "farm", elapsed: 5000 }).ok, true, "optional fields may be missing");

assert.equal(bad({ website: "http://spam" }).reason, "spam", "honeypot");
assert.equal(bad({ elapsed: 800 }).reason, "fast", "too fast");
assert.deepEqual(bad({ phone: "12345" }).fields, ["phone"], "bad phone");
assert.deepEqual(bad({ phone: "0321-ABCDEFG" }).fields, ["phone"], "letters in phone");
assert.deepEqual(bad({ name: "x".repeat(81) }).fields, ["name"], "name too long");
assert.deepEqual(bad({ message: "x".repeat(501) }).fields, ["message"], "message too long");
assert.deepEqual(bad({ city: "rawalpindi" }).fields, ["city"], "closed outlet");
assert.deepEqual(bad({ property: "castle" }).fields, ["property"], "unknown property");
assert.deepEqual(bad({ bill: -5 }).fields, ["bill"], "negative bill");
assert.equal(bad({ extra: "x" }).ok, false, "unknown key");
assert.equal(validate("nope").ok, false, "not an object");

const text = quoteMessage({ name: "Ali Khan", property: "home", city: "Lahore", bill: 45000, billMode: "rs", message: "Roof is flat." });
assert.match(text, /Ali Khan/);
assert.match(text, /Rs 45,000/);
assert.doesNotMatch(text, /0321/, "no phone number in the WhatsApp text");

// Handler: limiter and storage failures are never silent.
const { default: worker } = await import("./index.ts");
const post = (env, body = { ...good, website: "" }) =>
  worker.fetch(new Request("https://solarlink.com.pk/api/quote/", { method: "POST", headers: { origin: "https://solarlink.com.pk", "content-type": "application/json", "cf-connecting-ip": "203.0.113.9" }, body: JSON.stringify(body) }), env);
const okKv = { put: async () => {} };
const origError = console.error;
const logged = [];
console.error = (...a) => logged.push(a.join(" "));
try {
  assert.equal((await post({ LEADS: okKv, RATE: { limit: async () => ({ success: true }) } })).status, 200, "stored lead is 200");
  assert.equal((await post({ LEADS: okKv })).status, 503, "no limiter binding fails closed");
  assert.match(logged.at(-1), /RATELIMIT_UNAVAILABLE/, "missing limiter is logged");
  assert.equal((await post({ LEADS: okKv, SHOW_UNCONFIRMED: "1" })).status, 200, "review build may run without a limiter");
  assert.equal((await post({ LEADS: okKv, RATE: { limit: async () => { throw new Error("down"); } } })).status, 503, "throwing limiter fails closed");
  assert.equal((await post({ LEADS: okKv, RATE: { limit: async () => ({ success: false }) } })).status, 429, "over the limit");
  const failed = await post({ LEADS: { put: async () => { throw new Error("kv down"); } }, RATE: { limit: async () => ({ success: true }) } });
  const failedBody = await failed.json();
  assert.equal(failed.status, 502, "failed KV write is not a 200");
  assert.equal(failedBody.stored, false, "failed KV write says stored:false");
  assert.match(logged.at(-1), /LEAD_STORE_FAILED/, "failed KV write is logged for an alert");
  assert.doesNotMatch(logged.join("\n"), /Ali Khan|0321/, "logs carry no personal data");
} finally {
  console.error = origError;
}

console.log("worker selfcheck passed");
