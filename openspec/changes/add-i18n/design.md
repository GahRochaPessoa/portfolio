# Design: Internationalization (i18n)

## 1. Technical Strategy

We will use the **Localized Routing** pattern recommended by Next.js.

### 1.1 Middleware
A `middleware.ts` will be responsible for:
1.  Detecting the `Accept-Language` header.
2.  Checking for a stored cookie (if the user manually changed the language).
3.  Redirecting to the appropriate `/[locale]` path if no locale is present in the URL.

### 1.2 Folder Structure
Move existing routes into a dynamic segment:
`src/app/[locale]/page.tsx`
`src/app/[locale]/about/page.tsx`
...

### 1.3 Translations (Messages)
Messages will be stored in JSON files:
`messages/en.json`
`messages/pt-BR.json`

## 2. Component Integration

### 2.1 Language Switcher
A new component `LanguageSwitcher` will be added to the Navbar.
- It will list available locales.
- It will update the URL (e.g., from `/en/about` to `/pt-BR/about`) without losing the current route.

### 2.2 Server & Client Components
- **Server Components:** Use the library's `getTranslations` to fetch messages during SSR.
- **Client Components:** Use hooks like `useTranslations` for client-side interactivity.

## 3. SEO & Metadata
- Add `hreflang` tags to indicate available translations to search engines.
- Ensure the `lang` attribute on the `<html>` tag updates according to the active locale.
