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

## Icon line weight scales with size

Lucide icons are strokes on a 24px grid, so the line grows with the icon. At 16–24px a
1.75 stroke matches the reference; large placeholder art passes `strokeWidth={1.25}`.
See ADR 0008.
