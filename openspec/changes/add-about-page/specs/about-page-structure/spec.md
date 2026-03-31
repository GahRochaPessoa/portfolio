## ADDED Requirements

### Requirement: About page exposes core biography and background sections
The system SHALL provide a dedicated About page containing clearly separated sections for Who am I, Education, Projects, and Skills.

#### Scenario: Sections are present on the About page
- **WHEN** a user navigates to `/about`
- **THEN** the page SHALL render four sections with headings: "Who am I", "Education", "Projects", and "Skills".

#### Scenario: Sections have stable anchor IDs
- **WHEN** a user visits `/about#projects` or `/about#skills`
- **THEN** the browser SHALL scroll so that the corresponding section is visible near the top of the viewport.

