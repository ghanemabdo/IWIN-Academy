## 1. i18n plumbing
- [x] 1.1 `site.js` with languages and contact/social data
- [x] 1.2 Dictionaries with layout keys (nav, footer, menu labels) in all 3 languages
- [x] 1.3 `t` filter with English fallback
- [x] 1.4 Language switcher links to same page in other language (`unlang` URL filter; I18nPlugin not needed)
- [x] 1.5 `scripts/check-i18n.js` + `npm run check`
- [x] 1.6 `_redirects` root → `/en/`

## 2. Layout
- [x] 2.1 `base.njk` with `<html lang dir>`, meta, favicon, CSS/JS includes
- [x] 2.2 Header: logo, title, main menu (Home, Activities, About, Contact), language switcher
- [x] 2.3 Side menu: category → sub-activity tree using `<details>`; off-canvas drawer on mobile
- [x] 2.4 Footer: contact info, copyright (current year), social links
- [x] 2.5 `main.css` layout using logical properties only
- [x] 2.6 Verify `/ar/` mirrors correctly and keyboard navigation works
