# 0003: Light and dark themes

- **Status:** Accepted (chosen by the project owner); dark values provisional
- **Date:** 2026-12-19

## Context

The style guide and the Stitch designs are light only. The owner chose to give the
storefront light and dark themes like the admin. Pages prerender with Cache Components,
so the theme must be right on first paint without reading cookies on the server.

## Decision

- Three preferences: `light`, `dark` and `system` (the default, which falls back to
  light when the device has no preference).
- The same mechanism as the admin: the preference is stored in `localStorage`
  (`bbew-theme`), an inline `<head>` script sets `data-theme` on `<html>` before first
  paint, and `ThemeSync` follows OS changes and other tabs. Theme switches can reveal as
  a growing circle (View Transitions API).
- Dark values are a second set of the same tokens: warm dark greys built from the guide's
  `#191A18`, the same yellow, a lighter focus blue (`#86A3EE`), and adjusted status,
  trade and glass colours. All text pairs are checked to WCAG AA.
- Where the theme toggle sits is decided by the header design, not here.

## Consequences

- Every colour token needs a light and a dark value.
- Components never branch on `useTheme()` for anything visible before hydration; they
  use tokens, `dark:` or `[data-theme]` CSS.
- Dark mode is a departure from the designs and is logged as one.
