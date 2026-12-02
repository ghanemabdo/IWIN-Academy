## 1. Home
- [ ] 1.1 Hero banner with promo headline and CTA
- [ ] 1.2 Video slot (`<video>` with poster, or embed) — asset supplied by client
- [ ] 1.3 Brief description section
- [ ] 1.4 Overlapping category circles with float animation; description on `:hover`/`:focus-visible`; link to category page
- [ ] 1.5 Reduced-motion and mobile (stacked, descriptions visible) variants

## 2. About & Contact
- [ ] 2.1 About page sections: Who we are, Vision, Mission, Our Story
- [ ] 2.2 Contact page with phone/email and `form.njk` partial (`form_type=contact`)
- [ ] 2.3 Thank-you and error pages

## 3. Form backend
- [ ] 3.1 `functions/api/submit.js`: parse form, validate required fields/email/length limits
- [ ] 3.2 Reject when honeypot filled; verify Turnstile token server-side
- [ ] 3.3 Send email via Resend using env secrets
- [ ] 3.4 Redirect (303) to `/{lang}/thanks/` or `/{lang}/error/`
- [ ] 3.5 Local test with `wrangler pages dev` and Turnstile test keys

## 4. Content
- [ ] 4.1 EN/FR/AR dictionary entries for all three pages (placeholder copy flagged for native review)
