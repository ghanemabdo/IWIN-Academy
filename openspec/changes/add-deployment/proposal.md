## Why
Milestone 7: verify the site and publish it on Cloudflare Workers (static assets).

## What Changes
- Verification pass: build, i18n check, link check, manual RTL/a11y review, Lighthouse
- Cloudflare Worker connected to the Git repo (build `npm run build`, deploy `npx wrangler deploy`; `wrangler.toml` serves `_site` as assets and routes `/api/submit` to `worker.js`). Switched from Pages because the dashboard no longer offers Pages creation.
- Environment variables: `RESEND_API_KEY`, `TURNSTILE_SECRET`, `CONTACT_TO_EMAIL`
- `README.md` with run, edit-content, edit-theme and deploy instructions

## Impact
- Specs: `deploy` (new)
