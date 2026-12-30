# 0008: Lucide line icons, generated as components

- **Status:** Accepted (chosen by the project owner)
- **Date:** 2026-12-20
- **Supersedes:** [0004](0004-material-symbols-icons.md)

## Context

The owner asked for more premium-looking icons, and for the shop to match the reference
build of the build spec as closely as possible (a screen recording,
`docs/Screen Recording 2026-12-20 162142.mp4`). The build spec asks for "thin-stroke
line icons (Lucide-style, 1.75 stroke)", and the reference uses Lucide. The Material
Symbols chosen in ADR 0004 look heavier and rounder, so the shop looked unlike the
reference.

ADR 0004's revision also showed that a build-time SVG loader can serve the wrong icon in
`next dev`, so icons must stay plain JavaScript.

## Decision

- Use **Lucide** (ISC licence) from `lucide-static`, a dev dependency: the package is
  only read by the generator, never shipped.
- `scripts/generate-icons.mjs` (`pnpm icons`) reads the icons in use from Lucide's
  `icon-nodes.json` and writes `src/components/icons/generated.js`: one component per
  icon with the drawing inlined, on Lucide's 24px grid, `fill="none"`,
  `stroke="currentColor"`, **stroke width 1.75**, round caps and joins, 1em square,
  `aria-hidden`, `focusable="false"`. A `strokeWidth` prop changes the weight for one use
  (the large product placeholders use 1.25). The generated file is committed.
- Export names stay those of ADR 0004 (`CloseIcon`, `ShoppingCartIcon`,
  `KeyboardArrowDownIcon`…): they name the job, so no import changed. The list in the
  script maps each name to its Lucide drawing.
- Icons are imported only through `src/components/icons/index.js`. The animated icons
  (`MenuMorphIcon`, `SortArrowIcon`, `ThemeIcon`) were already drawn with a 1.75 stroke
  on a 24px grid, so they match.
- `@material-symbols/svg-300` and `@svgr/webpack` are removed.

## Consequences

- Every icon in the shop is a thin line icon at one weight, as in the reference.
- Adding an icon means adding it to the script's list and running `pnpm icons`; Lucide's
  names are at https://lucide.dev/icons. Lucide renames icons now and then (for example
  `trash-2` is `trash`, `circle-alert` is `circle-exclamation-point` in 1.94); the
  generator fails loudly on a missing name.
- Stroke icons scale their line with their size: large placeholder art passes a thinner
  `strokeWidth` so it doesn't look heavy.
