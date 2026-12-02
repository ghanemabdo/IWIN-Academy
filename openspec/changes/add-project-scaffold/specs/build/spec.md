## ADDED Requirements

### Requirement: Static build
The project SHALL build to static files in `_site/` with a single command and no runtime server.

#### Scenario: Clean build
- **WHEN** `npm run build` runs on a fresh clone after `npm install`
- **THEN** it exits 0 and `_site/` contains HTML, CSS, JS and image assets

### Requirement: Local preview
The project SHALL provide a live-reloading dev server.

#### Scenario: Dev server
- **WHEN** `npm start` runs
- **THEN** the site is served locally and reloads on source changes
