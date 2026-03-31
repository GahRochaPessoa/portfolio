## ADDED Requirements

### Requirement: Theme preference is persisted across sessions
The system SHALL persist the user’s selected theme (light or dark) so that it is restored on subsequent visits to the site.

#### Scenario: Preference stored after user changes theme
- **WHEN** the user changes the theme using the theme toggle
- **THEN** the system SHALL store the selected theme in persistent client-side storage.

#### Scenario: Preference restored on next visit
- **WHEN** a returning user with a stored theme preference visits the site
- **THEN** the system SHALL apply the stored theme before or during initial render so that the UI appears in the correct theme without requiring user interaction.

