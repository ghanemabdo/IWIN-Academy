# IWIN Academy website

Static website for IWIN Academy in English, French and Arabic (Arabic is laid out right-to-left). It's built with [Eleventy](https://www.11ty.dev/) and hosted on Cloudflare Workers (static assets). One small Worker script handles the contact and signup forms.

## Quick start

```sh
npm install
npm start          # dev server with live reload → http://localhost:8080/en/
npm run verify     # i18n key check + build + form tests + link check
npm run preview    # build, then run the site *with* the form handler on http://localhost:8787 (needs .dev.vars, see below)
```

## Where things live

| What | File |
|------|------|
| All text (EN/FR/AR) | `src/_data/i18n/en.json`, `fr.json`, `ar.json` |
| Colors, fonts, spacing | `src/css/theme.css` (the only place design values are defined) |
| Activity list (categories → activities, photos) | `src/_data/activities.json` |
| Contact info, social links, video, Turnstile site key | `src/_data/site.js` |
| Page layout (header, side menu, footer) | `src/_includes/base.njk`, `src/_includes/partials/` |
| Pages | `src/pages/` (one template generates all 3 languages) |
| Activity page template | `src/pages/activity.njk` (every activity page is built from it) |
| Form handler + Worker entry | `worker.js` |
| Logo, favicon, banner | `src/img/*.svg` |
| Specs and milestones | `openspec/` |

## Common edits

**Change text.** Edit the same key in all three dictionaries. `npm run check` fails if any language is missing a key, and so does every build, so a missing translation can't reach production. Templates never contain text directly. They look it up by key, e.g. `{{ "nav.home" | t }}`.

**Change the theme.** Edit the variables in `src/css/theme.css`, e.g. `--color-primary`, `--font-body`, `--radius`. The rest of the CSS uses only these variables. Each category has its own color (`--cat-martial-arts` etc.), used for its circle, cards and side-menu accent.

**Add an activity.**
1. Add `{ "slug": "kayaking" }` to the right category in `src/_data/activities.json`.
2. In each dictionary, add `categories.<category>.activities.kayaking` with `title`, `short` and `desc`.
3. Optional: add a `details` object (`requirements[]`, `program[]`, `times[]`, `venue`) to override the category defaults for that activity.

Its pages, side-menu entry and category card are generated automatically in all three languages. No template changes are needed.

**Add photos.** Put the images in `src/img/activities/` and list them on the activity, e.g. `{ "slug": "karate", "images": ["/img/activities/karate-1.jpg", "/img/activities/karate-2.jpg"] }`. Activities without `images` show the placeholders listed in `site.js`. Use 3:2 or 16:9 images about 1600px wide, compressed (WebP or JPG under 300 KB).

**Add the promo video.** Put the MP4 in `src/img/` and set `promoVideo: "/img/promo.mp4"` in `site.js`. For a large video, consider hosting it on YouTube or Cloudflare Stream and embedding it instead.

## Forms

Forms post to `/api/submit`. The handler checks the fields, rejects bots (a hidden honeypot field and a Cloudflare Turnstile check), emails the submission through [Resend](https://resend.com), and redirects the visitor to `/<lang>/thanks/` or `/<lang>/error/`.

Set these environment variables:

| Variable | Value |
|----------|-------|
| `RESEND_API_KEY` | Resend API key (free tier: 3,000 emails/month) |
| `MAIL_FROM` | Sender, e.g. `IWIN Academy <noreply@your-domain.com>` (domain must be verified in Resend) |
| `CONTACT_TO_EMAIL` | Address that receives the submissions |
| `TURNSTILE_SECRET` | Turnstile secret key |

For local testing, put them in `.dev.vars` (this file is git-ignored). The Turnstile test secret `1x0000000000000000000000000000000AA` always passes. Also replace `turnstileSiteKey` in `site.js` (currently Cloudflare's always-pass test key) with your real site key.

## Deploy to Cloudflare (Workers)

1. Push this repo to GitHub.
2. In Cloudflare, go to **Workers & Pages → Create application → From Git repository**, then select the repo.
   - Project name: `iwin-academy` (must match `name` in `wrangler.toml`)
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
   - Non-production branch deploy command: `npx wrangler versions upload`
3. Under **Settings → Variables and secrets**, add the four variables above (use type *Secret* for the keys).
4. Create a Turnstile widget for your domain under **Turnstile**. Put the site key in `site.js` and the secret in `TURNSTILE_SECRET`.
5. Optional: attach a custom domain under **Settings → Domains & Routes**, then update `url` in `site.js`.

Every push to `main` deploys to production; other branches upload a preview version with its own URL.

From your machine instead: `npx wrangler login`, then `npm run build && npx wrangler deploy`.

`wrangler.toml` serves `_site` as static assets; requests that match no file (i.e. `POST /api/submit`) go to `worker.js`. `_redirects` (`/` → `/en/`) is honoured by Workers static assets.

## Before launch: content to review

The text in every language is draft copy and needs review: French and Arabic by native speakers. The following are placeholders:

- Schedules, venues and requirements
- Phone number, email and social links
- About Us text
- Photos and the promo video
