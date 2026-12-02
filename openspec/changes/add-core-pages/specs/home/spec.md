## ADDED Requirements

### Requirement: Home content
The home page SHALL show a promo banner, a promotional video, and a brief description of the academy.

#### Scenario: Home loads
- **WHEN** a visitor opens `/{lang}/`
- **THEN** the banner, video and description are shown in that language

### Requirement: Category circles
The home page SHALL show one animated circle per activity category, overlapping each other.

#### Scenario: Hover or focus
- **WHEN** a visitor hovers or keyboard-focuses a circle
- **THEN** a brief description of that category appears

#### Scenario: Click
- **WHEN** a visitor clicks a circle
- **THEN** they navigate to that category's page in the current language

#### Scenario: Reduced motion
- **WHEN** the visitor's system requests reduced motion
- **THEN** circles do not animate
