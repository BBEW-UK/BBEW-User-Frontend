# 0004: Material Symbols as SVG components

- **Status:** Superseded by [0008](0008-lucide-line-icons.md)
- **Date:** 2026-12-19

## Context

The designs use the Material Symbols Outlined icon font at weight 300
(`'FILL' 0, 'wght' 300, 'opsz' 20`). The admin uses `lucide-react`, which looks
different. An icon font would download the whole set, show icon names as text until it
loads, and need a third-party font request.

## Decision

- Use Material Symbols **Outlined, weight 300**, from `@material-symbols/svg-300`
  (optimised SVG files, Apache-2.0).
- `scripts/generate-icons.mjs` (`pnpm icons`) reads the icons in use from the package
  and writes them to `src/components/icons/material.js` as plain React components with
  the path data inlined: 1em square, `fill="currentColor"`, `aria-hidden`,
  `focusable="false"`, viewBox kept. The generated file is committed.
- Icons are imported only through `src/components/icons/index.js`, which re-exports the
  generated components with readable names (`SearchIcon`). Filled variants come from the
  `-fill` files.

## Consequences

- Only the icons in use are shipped, as inline SVG, with no flash.
- Size follows the text size or `size-*`, and colour follows `text-*`.
- No loader converts `.svg` files at build time. Static images go in `public/` and are
  referenced by URL.
- Adding an icon means editing the list in the script and running `pnpm icons`.
- The `opsz` 20 optical size of the font has no SVG equivalent. The weight-300 outlines
  are drawn at 48px and scaled down, which can look slightly lighter at 18–20px. Accepted.

## Revision, 20/12/2026

The first version used `@svgr/webpack` as a Turbopack loader for every imported `.svg`.
In `next dev`, after icons were added to or removed from the index, the dev server
served one icon's compiled module in place of another (a sun where the close X should
be, a bell where an arrow should be) until its cache was cleared. Production builds were
not affected, but the risk of a wrong icon was not acceptable, so the loader was removed
and the icons are now generated once as ordinary JavaScript.
