## 1. i18n plumbing
- [ ] 1.1 `site.js` with languages and contact/social data
- [ ] 1.2 Dictionaries with layout keys (nav, footer, menu labels) in all 3 languages
- [ ] 1.3 `t` filter with English fallback
- [ ] 1.4 Register `I18nPlugin`; language switcher links to same page in other language
- [ ] 1.5 `scripts/check-i18n.js` + `npm run check`
- [ ] 1.6 `_redirects` root → `/en/`

## 2. Layout
- [ ] 2.1 `base.njk` with `<html lang dir>`, meta, favicon, CSS/JS includes
- [ ] 2.2 Header: logo, title, main menu (Home, Activities, About, Contact), language switcher
- [ ] 2.3 Side menu: category → sub-activity tree using `<details>`; off-canvas drawer on mobile
- [ ] 2.4 Footer: contact info, copyright (current year), social links
- [ ] 2.5 `main.css` layout using logical properties only
- [ ] 2.6 Verify `/ar/` mirrors correctly and keyboard navigation works
