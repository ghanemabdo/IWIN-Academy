## Why
Milestone 7: verify the site and publish it on Cloudflare Pages.

## What Changes
- Verification pass: build, i18n check, link check, manual RTL/a11y review, Lighthouse
- Cloudflare Pages project connected to the Git repo (build `npm run build`, output `_site`)
- Environment variables: `RESEND_API_KEY`, `TURNSTILE_SECRET`, `CONTACT_TO_EMAIL`
- `README.md` with run, edit-content, edit-theme and deploy instructions

## Impact
- Specs: `deploy` (new)
