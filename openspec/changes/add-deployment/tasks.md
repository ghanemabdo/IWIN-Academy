## 1. Test
- [ ] 1.1 `npm run build` and `npm run check` pass
- [ ] 1.2 `npx linkinator _site --recurse` reports no broken links
- [ ] 1.3 `wrangler pages dev _site`: submit contact and signup forms end-to-end
- [ ] 1.4 Manual review: `/ar/` RTL, circles hover/focus/click, carousel on mobile
- [ ] 1.5 Lighthouse accessibility ≥ 90 on home, category and sub-activity pages

## 2. Deploy
- [ ] 2.1 Push repo to GitHub
- [ ] 2.2 Create Cloudflare Pages project; set build command/output
- [ ] 2.3 Set env secrets; configure Turnstile site key for the domain; verify Resend sender domain
- [ ] 2.4 Test form on preview deployment, then promote to production
- [ ] 2.5 (Optional) attach custom domain

## 3. Docs
- [ ] 3.1 `README.md`: setup, editing text (dictionaries), editing theme, adding an activity, deploying
