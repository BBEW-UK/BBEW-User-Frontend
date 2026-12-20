# 0007: Elevation, glass and no gradients

- **Status:** Accepted
- **Date:** 2026-12-19

## Context

The Stitch design system builds hierarchy from white cards, grey wells and 1px borders,
with frosted glass on a few floating surfaces and very soft shadows. Its screens use a
mix of named shadows (`shadow-card`, `shadow-glass`, `shadow-modal`) and raw Tailwind
ones (`shadow-sm`, `shadow-xl`, `shadow-2xl`). None of the designs use gradients. The
admin already bans gradients and raw shadows.

## Decision

- **No gradients**, anywhere.
- **Four elevation tokens** and no other shadows: `shadow-card` (Stitch card),
  `shadow-pop` (menus, popovers, toasts), `shadow-modal` (Stitch modal: dialogs and
  drawers) and `shadow-glass` (Stitch glass). Raw Stitch shadows map onto them
  (`docs/design-system.md#translating-stitch-classes`). Dark values are stronger.
- **Glass** through two utilities, `.glass` and `.glass-ink` (Stitch `.glass-white` /
  `.glass-dark`: 22px blur, 130% saturation), used only on the surfaces the designs put
  it on: sticky header, mega menu, sticky filter / VAT toolbar, Quick Order modal frame,
  basket drawer, comparison tray. Never behind specifications, prices or photos. Without
  `backdrop-filter` support they fall back to solid surfaces.

## Consequences

- Depth stays mostly in borders and surface steps, as in the designs.
- A shadow or glass effect the designs need but these tokens don't cover becomes a new
  token, in both themes, rather than a one-off value.
