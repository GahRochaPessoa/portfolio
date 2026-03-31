## ADDED Requirements

### Requirement: Components use semantic theme tokens
The system SHALL define a set of semantic design tokens for colors and apply them consistently across components so that themes can be switched without changing component logic.

#### Scenario: Tokens defined for core surfaces and text
- **WHEN** the application is built
- **THEN** the design system SHALL expose semantic tokens for at least background, elevated background, primary text, muted text, accent, accent foreground, and border.

#### Scenario: Components reference tokens instead of raw colors
- **WHEN** a shared UI component (such as the navbar, footer, or primary button) is rendered
- **THEN** its colors SHALL be derived from the theme tokens rather than hard-coded color literals.

