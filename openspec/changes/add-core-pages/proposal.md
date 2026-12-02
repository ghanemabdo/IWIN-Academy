## Why
Milestone 5: the Home, About Us and Contact Us pages, plus the form backend shared with activity signup.

## What Changes
- Home: promo banner, video slot, brief description, 5 animated overlapping category circles (hover/focus = description, click = category page)
- About Us: Who we are, Vision, Mission, Our Story
- Contact Us: phone/email info + contact form
- `functions/api/submit.js`: Cloudflare Pages Function handling contact and signup forms (validation, honeypot, Turnstile, Resend email, localized redirect)
- Thank-you and error pages per language

## Impact
- Specs: `home` (new), `pages` (new), `forms` (new)
