## Why
Milestone 4: every page shares one layout (top banner + menu, side menu, body, footer) and must render in EN, FR and AR.

## What Changes
- `src/_data/site.js`: languages (`code`, `dir`, `name`), contact info, social links
- `src/_data/i18n/{en,fr,ar}.json` with layout keys
- `t` filter in `eleventy.config.js` (key lookup with English fallback); Eleventy `I18nPlugin` for language-switch URLs
- `base.njk` + partials: `header.njk`, `sidenav.njk`, `footer.njk`
- `src/js/main.js`: side-menu drawer toggle
- `scripts/check-i18n.js`: fails when dictionaries' key sets differ
- `src/_redirects`: `/ /en/ 302`

## Impact
- Specs: `layout` (new), `i18n` (new)
