# Known issues

## motion: layout projection crash (inherited from the admin)

In motion 15.0.2, a `layout` element inside an `AnimatePresence` child that is leaving
can throw `TypeError: Cannot read properties of undefined (reading 'x')`. This app has
15.0.3, and no changelog confirms a fix. **Rule until verified:** don't put `layout` on
small controls inside list items that can leave. See BBEW-Admin-Frontend
`docs/known-issues.md` for details.

## Fluid type and browser text zoom

The type scale uses `clamp(rem, rem + vw, rem)`. The `vw` part does not grow with the
browser's text-size setting, so large display headings grow a little less than body text
when a visitor zooms text only. Page zoom (Ctrl/Cmd +) is unaffected. Check 200% text
zoom on the first real pages.

## Control outlines below 3:1

WCAG 1.4.11 asks for 3:1 contrast on the boundary of a form control. The design values
are far below it: `border` 1.28:1 and `border-strong` 1.66:1 on white (1.95:1 in dark),
and the Stitch input wells (`panel` on white) only 1.11:1. Labels and placeholders
identify the fields, but the outline itself is faint. Decide when the first form is
built: keep the design's look, or add a darker control-outline token (for example
`#8A8D85`, 3.37:1 on white) and log it as a departure.

## Icon weight at small sizes

Material Symbols SVGs have no optical-size axis, so 18–20px icons can look slightly
lighter than the designs' icon font (`opsz` 20). See ADR 0004.

## Turbopack dev cache mixes up modules after icon changes

After .svg icons were added to or removed from `src/components/icons/index.js`, `next dev`
served the SVGR output of an icon (`request_quote.svg`) as `src/app/globals.css`
("Parsing CSS source code failed … import * as React"). `next build` was unaffected.
The on-disk dev cache is off (`experimental.turbopackFileSystemCacheForDev: false` in
`next.config.mjs`). If it happens anyway: stop `next dev`, delete `.next`, start again.
