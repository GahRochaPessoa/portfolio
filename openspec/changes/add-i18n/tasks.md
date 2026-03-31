## 1. Foundation & Configuration

- [x] 1.1 Install `next-intl`.
- [x] 1.2 Set up the `messages/` directory with `en.json` and `pt-BR.json` containing base keys for Navbar and Footer.
- [x] 1.3 Implement the `src/i18n/request.ts` configuration for `next-intl`.
- [x] 1.4 Configure `next.config.ts` to use `next-intl/plugin`.

## 2. Routing & Middleware

- [x] 2.1 Create `src/middleware.ts` using `next-intl/middleware`.
- [x] 2.2 Refactor the `src/app` structure to move all routes under `[locale]`.
- [x] 2.3 Update `layout.tsx` to set the `lang` attribute on the `<html>` tag from the `locale` parameter.

## 3. Component & Page Translation

- [x] 3.1 Create a `LanguageSwitcher` component.
- [x] 3.2 Update `Navbar.tsx` and `Footer.tsx` with translations and the new switcher.
- [x] 3.3 Translate the `Home` page (`src/app/[locale]/page.tsx`).
- [x] 3.4 Translate the `About` page (`src/app/[locale]/about/page.tsx`).
- [x] 3.5 Translate the `Contact` page (`src/app/[locale]/contact/page.tsx`).

## 4. Verification & Testing

- [x] 4.1 Verify automatic language detection.
- [x] 4.2 Verify manual language switching.
- [x] 4.3 Check SEO meta tags for each locale.
