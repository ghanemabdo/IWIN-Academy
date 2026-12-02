## ADDED Requirements

### Requirement: Centralized theme
All colors, fonts, radii, spacing and motion values SHALL be defined as CSS custom properties in `src/css/theme.css` and referenced everywhere else.

#### Scenario: Recolor site
- **WHEN** `--color-primary` is changed in `theme.css`
- **THEN** every element using the primary color updates without editing any other file

#### Scenario: Change font
- **WHEN** `--font-body` is changed in `theme.css`
- **THEN** all Latin-script body text uses the new font

### Requirement: Script-appropriate fonts
Arabic pages SHALL use an Arabic-capable font defined by its own token.

#### Scenario: Arabic page
- **WHEN** a page with `lang="ar"` renders
- **THEN** text uses `--font-body-ar`

### Requirement: Brand assets
The site SHALL ship a logo, favicon and banner as scalable SVG.

#### Scenario: Favicon
- **WHEN** any page loads
- **THEN** the browser tab shows the SVG favicon
