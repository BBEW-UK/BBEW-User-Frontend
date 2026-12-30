/**
 * Icon registry (ADR 0004). Thin line icons from Lucide, drawn with a 1.75 stroke and
 * round caps and joins, as the build spec asks ("Lucide-style, 1.75 stroke"). The icons
 * are plain React components generated into ./generated.js by scripts/generate-icons.mjs,
 * with the drawing inlined: nothing converts .svg files at build time. Each is 1em square
 * and uses currentColor, so set its size with text-* or size-* and its colour with text-*.
 * Pass strokeWidth to change the weight for one use (for example a bigger hero glyph).
 *
 * Rules:
 * - Import icons from here, never from the package or ./generated directly.
 * - To add one, add it to the list in scripts/generate-icons.mjs (alphabetical) and run
 *   `pnpm icons`. Never edit generated.js by hand.
 * - Export names describe the job (CloseIcon, ShoppingCartIcon), not the drawing, so a
 *   drawing can change without renaming imports.
 * - Icons are decorative (aria-hidden) by default. An icon-only button needs an
 *   aria-label on the button.
 *
 * Brand marks (social networks) are not in Lucide. They live in ./brand.js as
 * single-colour 24px components drawn to match the designs, and follow the same rules.
 */

export * from './generated';

// Brand marks
export { FacebookIcon, InstagramIcon, WhatsAppIcon } from './brand';

// Animated icons (drawn on the same 24px grid with a 1.75 stroke: they morph between states)
export { MenuMorphIcon, SortArrowIcon, ThemeIcon } from './MorphIcons';
