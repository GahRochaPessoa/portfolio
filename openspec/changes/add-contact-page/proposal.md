## Why

Visitors need a clear and easy way to reach you directly from the portfolio, without hunting for contact details in different places. A dedicated Contact page with LinkedIn, email, and a simple question form makes it straightforward for recruiters, collaborators, and clients to start a conversation.

## What Changes

- Add a `/contact` page with a layout consistent with the rest of the portfolio.
- Display your primary contact channels: LinkedIn profile link and email address.
- Add a contact form with fields for name, email, and message so visitors can send questions.
- Optionally show a short confirmation or success state after the form is submitted (even if initial implementation is client-side only).

## Capabilities

### New Capabilities
- `contact-page-structure`: A dedicated Contact page that groups your contact information and form in a clear layout.
- `contact-page-form`: A basic contact form that collects a visitor’s name, email, and message for inquiries.

### Modified Capabilities
- `<existing-name>`: <what requirement is changing>

## Impact

- New route and React component(s) under the `contact` segment of the Next.js app.
- Integration of LinkedIn and email links, potentially reused in other parts of the site later.
- A client-side form that can later be wired to an email service, API route, or external form backend without major layout changes.

