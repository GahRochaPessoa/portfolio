## ADDED Requirements

### Requirement: About page has in-page navigation links
The system SHALL provide in-page navigation on the About page with links that scroll to each main section.

#### Scenario: Local nav links scroll to sections
- **WHEN** a user is on the `/about` page
- **AND** clicks a link labeled "Who am I", "Education", "Projects", or "Skills" in the About page navigation
- **THEN** the viewport SHALL smoothly scroll to the corresponding section.

#### Scenario: Active section can be visually indicated
- **WHEN** the user scrolls the About page
- **THEN** the navigation MAY highlight the link for the section that is currently closest to the top of the viewport.

