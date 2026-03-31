## Why

This change introduces a first-class theme system with light and dark modes so the portfolio can adapt to user preferences, improve readability in different environments, and feel more polished and modern. Supporting both themes now also makes it easier to evolve the visual identity without large refactors later.

## What Changes

- Add a global theme system with `light` and `dark` modes.
- Add a theme toggle control in the main navigation so users can switch themes at any time.
- Persist the selected theme using `localStorage` so the preference is remembered between visits.
- Respect the browser `prefers-color-scheme` setting on first load when no explicit choice has been made.
- Define tokenized color variables (background, text, accents, borders, surface) for both themes instead of hard-coding colors per component.
- Update existing pages and shared components to consume the theme tokens rather than fixed colors.

## Capabilities

### New Capabilities

- `theme-switching`: End users can manually switch between light and dark themes via a visible toggle, with the choice applied immediately across the app.
- `theme-persistence`: The application remembers the user’s theme preference across sessions and restores it on subsequent visits.
- `theme-tokens`: The design system exposes a set of semantic color and spacing tokens that can be themed (light/dark) without changing component logic.

### Modified Capabilities

- `<existing-name>`: <what requirement is changing>

## Impact

- Styling in the root layout and global stylesheet will be updated to support theme variables and theme-specific styles.
- Shared components such as the navbar, footer, and buttons will be adjusted to use theme tokens instead of hard-coded colors.
- A small client-side script or hook will be added to initialize theme based on stored preference or system setting and to keep the DOM `class`/`data-theme` in sync.
- There is minimal backend impact; changes are primarily in the frontend React/Next.js layers and global CSS.
