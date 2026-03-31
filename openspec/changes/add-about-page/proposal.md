## Why

A dedicated About page gives visitors a structured way to understand who Gabriel is, his background, and what he builds, instead of relying only on the hero section of the home page. Having a scrollable, sectioned layout with anchors improves navigation and makes it easier to share or jump directly to Education, Projects, or Skills.

## What Changes

- Add a new `/about` page with a visually cohesive layout that matches the rest of the portfolio.
- Introduce four main sections on the About page: **Who am I**, **Education**, **Projects**, and **Skills**.
- Add a local navigation/header on the About page with links that smoothly scroll to each section.
- Ensure sections have stable anchor IDs so deep-linking (e.g. `/about#projects`) works.
- Optionally reuse existing card styles and tokens so the About page respects the current light/dark theme system.

## Capabilities

### New Capabilities
- `about-page-structure`: A dedicated About page with clearly defined sections for biography, education, projects, and skills.
- `about-page-section-navigation`: In-page navigation on the About page with links that scroll to and highlight the corresponding section.

### Modified Capabilities
- `<existing-name>`: <what requirement is changing>

## Impact

- New route and React component(s) under the `about` segment of the Next.js app.
- Possible reuse of existing layout, typography, and card components to ensure visual consistency.
- Minor updates to global or shared navigation (if needed) to make `/about` easily discoverable.

