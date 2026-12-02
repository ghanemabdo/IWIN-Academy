## Why
Milestone 6: the core offering — an Activities index, 5 category pages, and ~20 sub-activity pages derived from one template.

## What Changes
- `src/_data/activities.json`: categories → sub-activities (slug, i18n key, images, accent color)
- `src/_data/pages.js`: language × category and language × sub-activity lists for pagination
- `activities.njk` (index), `category.njk`, `activity.njk` (sub-activity template)
- `carousel.njk` partial (CSS scroll-snap + prev/next in `main.js`)
- Signup form reuses `form.njk` (`form_type=signup`, `activity=<slug>`)
- Dictionary entries for all categories and sub-activities

## Impact
- Specs: `activities` (new)
- Depends on: `add-core-pages` (forms)
