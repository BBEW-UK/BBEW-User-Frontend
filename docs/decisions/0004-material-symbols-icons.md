# 0004: Material Symbols as SVG components

- **Status:** Accepted (chosen by the project owner)
- **Date:** 2026-12-19

## Context

The designs use the Material Symbols Outlined icon font at weight 300
(`'FILL' 0, 'wght' 300, 'opsz' 20`). The admin uses `lucide-react`, which looks
different. An icon font would download the whole set, show icon names as text until it
loads, and need a third-party font request.

## Decision

- Use Material Symbols **Outlined, weight 300**, from `@material-symbols/svg-300`
  (optimised SVG files, Apache-2.0).
- `@svgr/webpack` (a loader Turbopack supports) turns each imported `.svg` into a React
  component, configured in `next.config.mjs`: 1em square, `fill="currentColor"`,
  `aria-hidden`, viewBox kept.
- Icons are imported only through `src/components/icons/index.js`, which re-exports the
  ones in use with readable names (`SearchIcon`). Filled variants come from the
  `-fill.svg` files.

## Consequences

- Only the icons in use are shipped, as inline SVG, with no flash.
- Size follows the text size or `size-*`, and colour follows `text-*`.
- Every imported `.svg` in the app becomes a component. Static images that should stay
  files go in `public/` and are referenced by URL.
- The `opsz` 20 optical size of the font has no SVG equivalent. The weight-300 outlines
  are drawn at 48px and scaled down, which can look slightly lighter at 18–20px. Accepted.
