# Proposal: Internationalization (i18n)

## 1. Context & Motivation

The current portfolio is English-only. To provide a truly personal and professional experience for global and local visitors, we need to support multiple languages (starting with **English (en)** and **Portuguese (pt-BR)**).

## 2. Goals

- **Automatic Detection:** Detect the visitor's preferred language from the browser settings.
- **Localized Routing:** Use URL prefixes (e.g., `/en/about`, `/pt-BR/about`) for better SEO and explicit language control.
- **State Management:** Persist the language choice across sessions.
- **UI Integration:** Add a language switcher component in the Navbar.

## 3. Scope

- **Affected Areas:** All pages (`/`, `/about`, `/contact`), Navbar, and Footer.
- **Out of Scope:** Translation of dynamic content from external APIs (if any).
- **Libraries:** We'll evaluate `next-intl` due to its deep integration with Next.js App Router and Server Components.

## 4. Expected Outcome

Users will land on a version of the site that matches their browser language. They will be able to manually toggle between languages, with all text content updating dynamically.
