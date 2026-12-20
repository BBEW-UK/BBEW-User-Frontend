# 0002: Follow the style guide and the Stitch designs strictly

- **Status:** Accepted (chosen by the project owner)
- **Date:** 2026-12-19

## Context

Two design sources exist for the customer site, and they disagree:

- `docs/BBEW_Website_Style_Guide.pdf`, from the client's designer, written for the
  customer website: Fraunces Bold titles, Archivo text, `#191A18` text, `#5D605A`
  captions, `#FFCE20` yellow (`#FFDB54` on hover), `#F3F3EF` panels, `#FBF3E4` warm
  panels, `#E3E4DD` dividers, a `#375FC1` focus ring, and a full type scale with weights
  450–700 and large display headings.
- The Stitch designs in `docs/designs/` (133 screens) and their design system: `#FFD600`
  yellow, Inter / Poppins / Manrope, an Apple-style grey palette, glass surfaces, radii,
  spacing and motion.

The admin adopted the guide's colours and fonts but kept its own weights (400/500) and
skipped the large headings. The owner wants the storefront to follow the design theme
more strictly than the admin does.

## Decision

- **The style guide sets** colours, fonts, the full type scale (sizes, line heights
  and weights, including 600–700 and the 50–94px display headings) and the yellow
  button rule.
- **The Stitch designs set** layout, grids, spacing, component anatomy, radii, glass
  surfaces, elevation, motion, the trade badge and status colours, and copy.
- **Where they disagree, the guide wins.** The full mapping is in
  `docs/design-system.md#conflicts-between-the-two-sources`.
- **Strict means:** each screen is built from its design file and matched at 390px and
  1440px. Every Stitch class is translated to a token. Nothing is invented: a screen,
  state or breakpoint without a design is asked about, not improvised. Departures are
  allowed only for real design bugs, accessibility and the dark theme, and each one is
  logged.
- **Fonts:** Archivo and Fraunces as variable fonts through `next/font`, so the guide's
  exact weights (450, 640, 650) render without synthesis. Poppins, Manrope and Inter are
  not used, including for prices and KPIs.
- **Type scale between sizes:** the guide gives each role at 390px and 1440px. Sizes and
  line heights scale smoothly between those widths (`clamp()`) and hold at the guide's
  values outside them. This is an implementation choice; see open question #6.
- **Canvas:** white (the guide's Background), with `#F3F3EF` panels for photo frames,
  input wells and alternating sections, matching where Stitch used its greys.

## Consequences

- The storefront and the admin share colours and fonts but not weights, heading sizes or
  canvas colour.
- Values the guide doesn't give (pressed yellow, the hover fills, dark theme) are
  derived and listed as such.
- The Stitch HTML can't be pasted: every class goes through the translation table, which
  makes building slower but keeps every value in tokens.
