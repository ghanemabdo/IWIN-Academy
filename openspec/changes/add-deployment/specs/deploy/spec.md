## ADDED Requirements

### Requirement: Automated deployment
Pushing to the main branch SHALL build and publish the site on Cloudflare Workers (static assets); other branches SHALL get preview versions.

#### Scenario: Push to main
- **WHEN** a commit is pushed to `main`
- **THEN** Cloudflare builds with `npm run build`, runs `npx wrangler deploy`, and serves `_site` in production

### Requirement: Secret handling
API keys SHALL be stored only as Cloudflare environment variables, never in the repository.

#### Scenario: Repo scan
- **WHEN** the repository is searched for API keys
- **THEN** none are found

### Requirement: Pre-release checks
A release SHALL pass the build, i18n key check and link check.

#### Scenario: Broken translation
- **WHEN** a dictionary is missing a key
- **THEN** `npm run check` fails before deploy
