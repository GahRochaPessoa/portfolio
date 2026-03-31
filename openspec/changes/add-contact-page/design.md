## Context

The portfolio uses a shared layout and glassmorphism-inspired cards, plus a light/dark theme with CSS tokens. There is already a `/contact` link from the home page CTA, but the Contact page route and UI still need to be implemented. The Contact page should expose LinkedIn, email, and a simple question form in a way that feels consistent with the rest of the site.

## Goals / Non-Goals

**Goals:**
- Create a dedicated `/contact` route with a responsive layout.
- Display LinkedIn and email as primary contact methods with clear labels and accessible links.
- Add a simple contact form with fields for name, email, and message, plus a basic client-side “message sent” confirmation.
- Reuse existing tokens and card styles (`glass-card`, typography, etc.) so the page looks cohesive with other pages.

**Non-Goals:**
- Implementing backend processing or email delivery for the form (initially it can be client-side only).
- Building a full contact management system or inbox.
- Changing global navigation beyond ensuring the contact link points to `/contact`.

## Decisions

- Use `app/contact/page.tsx` as the main Contact page component, implemented as a client component so it can manage simple form state and feedback without extra wrappers.
- Layout: a hero-style header with a short description, a section listing LinkedIn and email, and a form card for sending questions.
- Form fields: required text inputs for name and email, and a textarea for the message; validation can be minimal (HTML5 `required` attributes) for now.
- On submit: prevent default, show a lightweight success message and clear the form fields; later this can be replaced with an API call or third-party form integration without redesigning the layout.
- Use existing theme tokens and `glass-card` utilities for the cards and background to ensure dark/light compatibility.

## Risks / Trade-offs

- A purely client-side “fake” submit might confuse a few users who expect a real email to be sent; clear microcopy around the form or future backend integration can mitigate this.
- Making `page.tsx` a client component slightly increases the bundle size compared to a purely static server component, but the benefit of local form state and interactions outweighs this for a single page.
- If more complex validation or spam protection is added in the future, the form logic will need to be refactored, but the current structure should still be reusable.

