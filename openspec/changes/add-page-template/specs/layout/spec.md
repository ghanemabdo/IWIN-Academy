## ADDED Requirements

### Requirement: Shared page layout
Every page SHALL render a top banner with title and main menu, a side menu, a body region, and a footer.

#### Scenario: Any page
- **WHEN** any page renders
- **THEN** it contains the header with logo, title and menu; the side menu; the page content in `<main>`; and the footer with contact info, copyright and social links

### Requirement: Side menu
The side menu SHALL list all categories with their sub-activities and collapse into a toggleable drawer on small screens.

#### Scenario: Mobile drawer
- **WHEN** the viewport is narrow and the user activates the menu button
- **THEN** the side menu opens, and activating it again (or pressing Escape) closes it

### Requirement: Keyboard accessibility
All menus SHALL be operable by keyboard with visible focus.

#### Scenario: Tab through header
- **WHEN** a user tabs through the header
- **THEN** each link receives a visible focus indicator
