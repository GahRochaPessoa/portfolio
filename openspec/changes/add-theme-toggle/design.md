## Context

The portfolio application is a Next.js app with shared layout and global styles that currently assume a single visual theme. Colors are likely hard-coded in `globals.css` and individual components, which makes it difficult to support alternative themes or evolve the design consistently. This change introduces a theme system that supports light and dark variants using semantic design tokens applied at the application root.

## Goals / Non-Goals

**Goals:**
- Provide two visual themes: `light` (default) and `dark`.
- Offer a visible, accessible theme toggle (likely in the navbar) that switches themes instantly without a page reload.
- Persist the user’s selected theme in `localStorage` and restore it on subsequent visits.
- Respect the OS/browser `prefers-color-scheme` as the initial theme when no explicit choice has been saved.
- Centralize colors into semantic CSS variables (tokens) that components consume instead of using hard-coded values.

**Non-Goals:**
- Redesigning layout structure or navigation behavior.
- Introducing arbitrary additional themes beyond light and dark.
- Changing any backend or data-fetching behavior.
- Building a full design-system library; this is a focused theming layer that works with existing components.

## Decisions

- Represent theme at the document level via a `data-theme` attribute on the `<html>` or `<body>` element (e.g., `data-theme="light"` / `data-theme="dark"`), so CSS can target `[data-theme="dark"]` blocks for overrides.
- Define a base set of CSS variables in `globals.css` for semantic tokens (e.g., `--bg`, `--bg-elevated`, `--text`, `--muted`, `--accent`, `--accent-foreground`, `--border`) under the `:root` (light theme) and override them under `[data-theme="dark"]`.
- Implement a small React client-side theme provider or hook that:
  - Reads `localStorage.theme` on mount.
  - Falls back to `window.matchMedia("(prefers-color-scheme: dark)")` for the first determination when no stored value exists.
  - Applies the chosen theme by setting the `data-theme` attribute and storing updates back to `localStorage`.
- Expose a simple API for components (e.g., `useTheme()` hook) that returns the current theme and a `toggleTheme()` function for the UI toggle.
- Place the theme toggle UI in the navbar so it is globally visible; the toggle may be a switch, icon button (sun/moon), or small segmented control.

## Risks / Trade-offs

- There is minor risk of a “flash” of the wrong theme on first paint if the theme is only set after React mounts. This can be mitigated later with an inline script that applies the stored theme before hydration if needed.
- Centralizing colors into tokens requires touching multiple existing styles; if any component continues to use hard-coded colors, it may look inconsistent between themes.
- If additional themes or brand variants are requested later, the current token set might need to be expanded, but the `data-theme` and token approach should scale reasonably well.

