// Self-check for functions/api/submit.js with fetch mocked. Run: npm test
import assert from "node:assert/strict";
import { onRequestPost } from "../functions/api/submit.js";

const env = { RESEND_API_KEY: "k", TURNSTILE_SECRET: "s", CONTACT_TO_EMAIL: "to@x.com", MAIL_FROM: "from@x.com" };
let sent, turnstileOk;
globalThis.fetch = async (url, opts) => {
  if (url.includes("turnstile")) return new Response(JSON.stringify({ success: turnstileOk }));
  sent.push(JSON.parse(opts.body));
  return new Response("{}", { status: 200 });
};

async function submit(fields, tsOk = true) {
  sent = []; turnstileOk = tsOk;
  const body = new URLSearchParams({ lang: "fr", "cf-turnstile-response": "tok", ...fields });
  const res = await onRequestPost({ request: new Request("https://site.test/api/submit", { method: "POST", body }), env });
  return { status: res.status, to: new URL(res.headers.get("Location")).pathname, emails: sent };
}

const contact = { form_type: "contact", name: "Ana", email: "ana@x.com", message: "Hello" };
const signup = { form_type: "signup", name: "Ana", email: "ana@x.com", activity: "Karate" };

let r = await submit(contact);
assert.deepEqual([r.status, r.to, r.emails.length], [303, "/fr/thanks/", 1]);
assert.equal(r.emails[0].reply_to, "ana@x.com");

r = await submit(signup);
assert.equal(r.to, "/fr/thanks/");
assert.match(r.emails[0].subject, /^Signup: Karate/);

r = await submit({ ...contact, website: "spam" });               // honeypot
assert.deepEqual([r.to, r.emails.length], ["/fr/thanks/", 0]);

r = await submit(contact, false);                                // turnstile fails
assert.deepEqual([r.to, r.emails.length], ["/fr/error/", 0]);

for (const bad of [{ email: "nope" }, { name: "" }, { message: "" }, { message: "x".repeat(2001) }, { form_type: "other" }]) {
  r = await submit({ ...contact, ...bad });
  assert.deepEqual([r.to, r.emails.length], ["/fr/error/", 0], JSON.stringify(bad));
}
r = await submit({ ...signup, activity: "" });                   // signup needs activity
assert.equal(r.to, "/fr/error/");

r = await submit({ ...contact, name: "Eve\r\nBcc: x@y.com" });  // no header injection in subject
assert.ok(!/[\r\n]/.test(r.emails[0].subject));

r = await submit({ ...contact, lang: "xx" });                    // unknown lang → en
assert.equal(r.to, "/en/thanks/");

console.log("submit.js: all checks passed");
