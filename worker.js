// Cloudflare Worker: serves the built site (_site) as static assets; handles POST /api/submit.
// Handles the contact form and activity signup forms, then redirects to a localized result page.
// Env (Cloudflare dashboard → Settings → Variables and Secrets): RESEND_API_KEY, TURNSTILE_SECRET, CONTACT_TO_EMAIL, MAIL_FROM

const LANGS = ["en", "fr", "ar"];
const MAX = { name: 100, email: 200, phone: 40, message: 2000, activity: 150 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function onRequestPost({ request, env }) {
  let form;
  try { form = await request.formData(); } catch { form = new FormData(); }
  const get = (k) => String(form.get(k) ?? "").trim();

  const lang = LANGS.includes(get("lang")) ? get("lang") : "en";
  const done = (ok) => Response.redirect(new URL(`/${lang}/${ok ? "thanks" : "error"}/`, request.url).toString(), 303);

  // Honeypot filled → bot. Pretend success, send nothing.
  if (get("website")) return done(true);

  const type = get("form_type");
  const data = Object.fromEntries(Object.keys(MAX).map((k) => [k, get(k)]));
  const valid =
    (type === "contact" || type === "signup") &&
    data.name && EMAIL_RE.test(data.email) &&
    (type === "signup" ? data.activity : data.message) &&
    Object.entries(MAX).every(([k, max]) => data[k].length <= max);
  if (!valid) return done(false);

  // Turnstile (server-side verification)
  const ts = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({
      secret: env.TURNSTILE_SECRET ?? "",
      response: get("cf-turnstile-response"),
      remoteip: request.headers.get("CF-Connecting-IP") ?? "",
    }),
  }).then((r) => r.json()).catch(() => ({ success: false }));
  if (!ts.success) { console.error("turnstile failed", ts["error-codes"]); return done(false); }

  // Plain-text email; strip line breaks from anything that lands in the subject.
  const oneLine = (s) => s.replace(/[\r\n]+/g, " ");
  const subject = type === "signup"
    ? `Signup: ${oneLine(data.activity)} — ${oneLine(data.name)}`
    : `Contact form — ${oneLine(data.name)}`;
  const text = [
    `Form: ${type}`, `Language: ${lang}`,
    type === "signup" ? `Activity: ${data.activity}` : null,
    `Name: ${data.name}`, `Email: ${data.email}`, `Phone: ${data.phone || "-"}`,
    "", data.message || "(no message)",
  ].filter((l) => l !== null).join("\n");

  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: env.MAIL_FROM, to: env.CONTACT_TO_EMAIL, reply_to: data.email, subject, text }),
  }).then(async (r) => r.ok || (console.error("resend failed", r.status, await r.text()), false))
    .catch((e) => (console.error("resend error", e), false));

  return done(sent);
}

// Static files are served before this runs; only unmatched requests (e.g. /api/submit) reach it.
export default {
  fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/submit" && request.method === "POST") return onRequestPost({ request, env });
    return env.ASSETS.fetch(request);
  },
};
