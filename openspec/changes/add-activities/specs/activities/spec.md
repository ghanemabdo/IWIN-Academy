## ADDED Requirements

### Requirement: Activity hierarchy pages
The site SHALL have an Activities index, one page per category, and one page per sub-activity, in every language.

#### Scenario: Category page
- **WHEN** a visitor opens `/{lang}/activities/{category}/`
- **THEN** the category description and links to each of its sub-activities are shown

### Requirement: Sub-activity template
Every sub-activity page SHALL be generated from a single shared template and show a photo carousel, description, requirements, program, times, venue and a signup form.

#### Scenario: Sub-activity page
- **WHEN** a visitor opens `/{lang}/activities/{category}/{activity}/`
- **THEN** all listed sections are shown in that language

#### Scenario: Signup
- **WHEN** a visitor submits the signup form on a sub-activity page
- **THEN** the submission identifies that sub-activity (see `forms` spec)

### Requirement: Data-driven activities
Adding a sub-activity SHALL require only a data entry and dictionary keys, not template changes.

#### Scenario: New activity
- **WHEN** an entry is added to `activities.json` with matching dictionary keys
- **THEN** its pages are generated in all languages and it appears in the side menu and category page

### Requirement: Carousel
The carousel SHALL be navigable by swipe/scroll, buttons and keyboard.

#### Scenario: Keyboard
- **WHEN** a keyboard user activates the next button
- **THEN** the carousel advances one photo
