## 1. Theme system foundation

- [x] 1.1 Introduce `data-theme` attribute handling in the root layout or a theme provider to support `light` and `dark` values.
- [x] 1.2 Define semantic CSS variables (tokens) for background, text, accent, border, and surfaces in `globals.css` for the light theme.
- [x] 1.3 Add `[data-theme="dark"]` overrides in `globals.css` that set the dark theme values for the same tokens.

## 2. Theme state and persistence

- [x] 2.1 Implement a `useTheme` hook or theme context that exposes `theme` and `toggleTheme` and applies the `data-theme` attribute.
- [x] 2.2 On initial load, read the stored theme from `localStorage` and fall back to `prefers-color-scheme` when no preference exists.
- [x] 2.3 Persist theme changes to `localStorage` whenever the user toggles between light and dark modes.

## 3. UI integration

- [x] 3.1 Add a theme toggle control (e.g., sun/moon button or switch) to the navbar component, wired to the theme hook.
- [x] 3.2 Update key shared components (navbar, footer, buttons, cards) to consume the new CSS tokens instead of hard-coded colors.
- [x] 3.3 Verify that both light and dark themes meet basic contrast and readability expectations across pages.
