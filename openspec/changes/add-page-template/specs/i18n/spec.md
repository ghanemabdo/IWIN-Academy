## ADDED Requirements

### Requirement: Three languages
Every page SHALL be available in English, French and Arabic under `/en/`, `/fr/` and `/ar/`.

#### Scenario: Root URL
- **WHEN** a visitor requests `/`
- **THEN** they are redirected to `/en/`

#### Scenario: Language switch
- **WHEN** a visitor selects another language on any page
- **THEN** they land on the same page in that language

### Requirement: Keyed dictionaries
All user-facing text SHALL come from per-language JSON dictionaries via keys; templates SHALL NOT contain literal copy.

#### Scenario: Missing translation
- **WHEN** a key is missing in `fr.json`
- **THEN** the English value is shown and `npm run check` fails listing the missing key

### Requirement: Right-to-left Arabic
Arabic pages SHALL render right-to-left.

#### Scenario: Arabic layout
- **WHEN** an `/ar/` page renders
- **THEN** `<html dir="rtl" lang="ar">` is set and the layout mirrors (side menu on the right)
