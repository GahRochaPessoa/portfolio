## ADDED Requirements

### Requirement: User can switch between light and dark themes
The system SHALL allow the user to switch between a light theme and a dark theme at any time via a visible theme control in the main UI.

#### Scenario: User switches from light to dark
- **WHEN** the current theme is light
- **AND** the user activates the theme toggle to select dark mode
- **THEN** the application SHALL update global styling to the dark theme without a full page reload
- **AND** all visible layout regions (background, text, header, footer, buttons, and cards) SHALL render using dark-theme tokens.

#### Scenario: Theme toggle is visible
- **WHEN** the main page is rendered
- **THEN** the user SHALL see a theme control that clearly indicates the current theme (light or dark).

