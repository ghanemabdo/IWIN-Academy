# IWIN Academy Website

## Purpose
Static, trilingual (English, French, Arabic) marketing site for IWIN Academy, presenting 5 activity categories and ~20 sub-activities, with signup and contact forms. Designed to become dynamic later without a rewrite.

## Tech Stack
- Eleventy (11ty) v3, Nunjucks templates
- Plain CSS with custom properties (no preprocessors, no CSS framework)
- Vanilla JS (< 50 lines): side-menu toggle, carousel buttons
- Cloudflare Workers with static assets (hosting); `worker.js` serves `_site` and handles `POST /api/submit` for forms
- Resend (email delivery), Cloudflare Turnstile (spam protection)

## Conventions
- **i18n:** all user-facing text lives in `src/_data/i18n/{en,fr,ar}.json` under dotted keys (`nav.home`, `act.karate.desc`). Templates never contain literal copy; they use `{{ "key" | t(lang) }}`. Missing keys fall back to English. `scripts/check-i18n.js` must pass.
- **URLs:** `/{lang}/…` for every page; `/` redirects to `/en/`.
- **RTL:** `<html lang dir>` set per language. CSS uses logical properties only (`margin-inline-start`, `inset-inline-end`, `text-align: start`). No `left`/`right` in CSS.
- **Theme:** colors, fonts, radii and spacing are defined only in `src/css/theme.css` as custom properties. Other CSS references variables, never raw values.
- **Templates over copies:** each page type is one template paginated over languages (and activities). Adding an activity = one entry in `activities.json` + dictionary keys.
- **Accessibility:** interactive content reachable by keyboard; hover effects mirrored on `:focus-visible`; animations disabled under `prefers-reduced-motion`.

## Constraints
- No database, no CMS, no user accounts.
- Secrets (`RESEND_API_KEY`, `TURNSTILE_SECRET`) only in Cloudflare environment variables.
- Free tiers only.

## Content
1. Martial Arts & Self-Defense: Karate, Kickboxing, Wrestling, MMA, Self-Defense
2. Fitness & Athletic Performance: Kids & Youth Fitness, Adult Fitness, Girls & Women's Fitness, Triathlon Development, Sport-Specific Fitness
3. After-School & Homeschool Programs: Martial Arts & Self-Defense, Fitness Programs, Brain Games & Mental Skills
4. Outdoor Skills & Adventure: Camping, Fishing, Hiking
5. Workshops & Experiences: Public Speaking & Communication, Arts Drawing & Crafts, Teamwork & Leadership, Brain Games & Problem-Solving

## Milestones
| # | Change | Capabilities |
|---|--------|--------------|
| 1 | (this setup) | — |
| 2 | `add-project-scaffold` | build |
| 3 | `add-brand-theme` | theme |
| 4 | `add-page-template` | layout, i18n |
| 5 | `add-core-pages` | home, pages, forms |
| 6 | `add-activities` | activities |
| 7 | `add-deployment` | deploy |
