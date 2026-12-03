## 1. Test
- [x] 1.1 `npm run build` and `npm run check` pass
- [x] 1.2 `npx linkinator _site --recurse` reports no broken links
- [x] 1.3 `wrangler dev`: submit contact and signup forms end-to-end (verified up to Resend with test keys; real delivery pending production keys)
- [x] 1.4 Manual review: `/ar/` RTL, circles hover/focus/click, carousel on mobile
- [x] 1.5 Lighthouse accessibility ≥ 90 on home, category and sub-activity pages

## 2. Deploy
- [ ] 2.1 Push repo to GitHub
- [ ] 2.2 Create Cloudflare Worker from Git; build `npm run build`, deploy `npx wrangler deploy`, non-prod `npx wrangler versions upload`
- [ ] 2.3 Set env secrets; configure Turnstile site key for the domain; verify Resend sender domain
- [ ] 2.4 Test form on preview deployment, then promote to production
- [ ] 2.5 (Optional) attach custom domain

## 3. Docs
- [x] 3.1 `README.md`: setup, editing text (dictionaries), editing theme, adding an activity, deploying
