## ADDED Requirements

### Requirement: Form submission by email
Contact and signup forms SHALL submit to `/api/submit`, which emails the submission to the academy.

#### Scenario: Valid submission
- **WHEN** a visitor submits a form with all required fields valid and a valid Turnstile token
- **THEN** an email with the submitted fields (and activity name for signups) is sent and the visitor is redirected to `/{lang}/thanks/`

#### Scenario: Invalid input
- **WHEN** a required field is missing, the email is malformed, or a field exceeds its length limit
- **THEN** no email is sent and the visitor is redirected to `/{lang}/error/`

### Requirement: Spam protection
The form endpoint SHALL reject automated submissions.

#### Scenario: Honeypot filled
- **WHEN** the hidden honeypot field is non-empty
- **THEN** no email is sent

#### Scenario: Turnstile fails
- **WHEN** Turnstile verification fails server-side
- **THEN** no email is sent and the visitor is redirected to `/{lang}/error/`

### Requirement: Works without JavaScript
Forms SHALL submit as standard HTML form posts.

#### Scenario: JS disabled
- **WHEN** JavaScript is disabled and the form is submitted
- **THEN** the request reaches `/api/submit` and the visitor is redirected to a result page
