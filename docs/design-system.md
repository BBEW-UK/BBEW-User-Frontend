# Design system

The storefront follows its designs **strictly** (ADR 0002). This document says where each
design decision comes from, how to translate the designs into code, and which tokens
exist. Every value lives in `src/app/globals.css`.

## Sources and authority

| Order | Source | Governs |
| ----- | ------ | ------- |
| 1 | [BBEW_Website_Style_Guide.pdf](BBEW_Website_Style_Guide.pdf), from the client's designer | Colours, fonts, the type scale (sizes, line heights **and weights**), the yellow button rule, the focus ring |
| 2 | [designs/](designs/) (Stitch: 133 screens, most at 390px and 1440px) and [designs/bbew_design_system.md](designs/bbew_design_system.md) | Layout, grids, spacing, component anatomy, radii, glass surfaces, elevation, motion, semantic tag colours, copy and voice |

Where the two disagree, **the style guide wins** (see [the conflict table](#conflicts-between-the-two-sources)).
The designs are light only; the dark theme is derived ([Themes](#themes)).

**Shop pages (home, `/products`, `/products/[id]`) and the site chrome** follow the owner's
build spec, [BBEW_build_spec_for_Claude_Code.md](BBEW_build_spec_for_Claude_Code.md), which
describes their reference site (owner's instruction, 20/12/2026). It takes the place of
the `bbew_storefront_*`, `bbew_explore_products_*` and `bbew_product_details_*` Stitch
pairs for those screens. The spec's colours and fonts are the style guide's, so they map
onto the existing tokens; everything else in it is translated with the rules below. The
differences are in [Departures](#departures-from-the-designs).

### What "strict" means here

The admin treats its designs as loose references. The storefront does not:

1. **Build from the design file, not from memory.** For each screen, open its
   `code.html` at 390px and at 1440px and reproduce the structure, order, spacing,
   alignment, radii, sizes, copy and states it shows.
2. **Translate, don't approximate.** Every Stitch class maps to a token with the
   [translation table](#translating-stitch-classes). If a Stitch value has no token,
   add a token (in both themes) rather than an arbitrary value, and note it here.
3. **No invented design.** No new sections, decoration, colours, illustrations or
   layouts the design does not show. If a state (empty, error, loading) or a breakpoint
   has no design, ask; don't improvise one.
4. **Allowed departures only:** real layout bugs in a design (overflowing tables,
   wrapping wordmarks), accessibility fixes (contrast, 44px targets, focus, labels), the
   dark theme, and behaviour the design cannot show (animation, loading). Log every
   departure in [Departures](#departures-from-the-designs).
5. **Check visually.** Before a screen is done, compare it with the design side by side
   at 390px and 1440px in both themes.

## Conflicts between the two sources

| Stitch design system | Storefront uses (style guide) | Token |
| -------------------- | ----------------------------- | ----- |
| Yellow `#FFD600`, hover `#F2C900` | `#FFCE20`, hover `#FFDB54` (lighter, per the guide) | `primary`, `primary-hover` |
| Pressed `#E6BD00` | `#F2C000` (derived, one step darker than the guide's yellow) | `primary-press` |
| Text `#1D1D1F` / `#111111` | `#191A18` | `fg` |
| Secondary text `#6E6E73` | `#5D605A` | `muted` |
| Grey surface `#F5F5F7` (also `#FAFAFA` on the storefront canvas) | Panels `#F3F3EF` | `panel` |
| Primary soft `#FFF9DB` | Warm panels `#FBF3E4` | `primary-soft`, `panel-warm` |
| Outline `#E5E5E7` | Dividers `#E3E4DD` | `border` |
| Brand black `#111111`, surface dark `#171717`, charcoal `#27272A` | `#191A18` | `ink`, `ink-hover` |
| Focus: brand yellow | `#375FC1` blue | `focus` |
| Inter (UI), Poppins (marketing headings), Manrope (trade headings, KPIs, prices) | **Archivo** for everything except page and section titles; **Fraunces Bold** for those | `font-sans`, `font-title` |
| Stitch type scale (display-lg 56, headline-lg 40 …) | The guide's scale (H1 94/79/67, H2 51 … on desktop) | `text-h1-home` … ([Type](#type)) |
| Weights 400–700 by Stitch role | The guide's weights: 450 body, 600 buttons, 640 labels, 650 subheadings, 700 titles | `font-text`, `font-strong`, `font-label`, `font-heading`, `font-bold` |

Stitch values kept because the guide is silent: radii, spacing, grid, glass, elevation,
motion, the trade badge `#FFF3B0` and the status colours (discount/error red `#B91C1C`,
new/in-stock green `#166534`, warning `#92400E` on `#FEF3C7`).

**Different from the admin:** the storefront uses the guide's heavier weights and its
large marketing headings (the admin keeps 400/500 and compact titles), does not use
Poppins, uses a white canvas (the guide's Background) instead of the admin's grey one,
and draws its Lucide icons with a 1.75 stroke (ADR 0008).

## Rules

1. **Tokens only.** No raw hex, `rgb()`, arbitrary sizes (`text-[15px]`, `rounded-[14px]`,
   `max-w-[1440px]`) or raw `shadow-*` values in components.
2. **No gradients** (the designs have none). **Shadows only** through `shadow-card`,
   `shadow-pop`, `shadow-modal` and `shadow-glass`. Depth comes first from 1px `border`
   lines and surface steps (`surface` on `panel`).
3. **Yellow is a fill, never text on white.** `bg-primary text-on-primary`, `hover:bg-primary-hover`.
   Brand-coloured text and icons use `text-primary-ink`. Yellow is reserved for the
   primary purchasing actions (Quick Order, Add to Basket, Add to job list, search
   submit), as in the designs. Keep the rest of the UI neutral. One exception, from the
   build spec and its reference: the active category tab, rail item and mega menu row
   are yellow (see Departures).
4. **Weights come from the type role.** `text-h3`, `text-button` and the rest set the
   guide's weight themselves. Explicit weights are only for the dense sizes:
   `font-text` (450), `font-medium` (500), `font-strong` (600). Never `font-normal` (400)
   for Archivo text, and `font-bold` only on Fraunces titles.
5. **Glass only where the designs put it:** sticky header, category mega menu, sticky
   filter / VAT toolbar, Quick Order modal frame, basket drawer, comparison tray. One
   exception, at the owner's request: product detail cards and the controls that sit on
   yellow panels and product photos use the softer `.glass-soft` (see Departures).
   Check text contrast on it (muted text over the yellow is 5.3:1).
6. **Mobile first.** Base classes for a 390px phone (and nothing breaks at 360px), then
   `sm:`, `md:` (768, tablet), `lg:`, `xl:`, `2xl:` and `3xl:` (1920). Check at 360, 390,
   768, 1024, 1440 and 1920.
7. **Touch targets** at least 44×44px (Stitch controls are `h-11`).
8. **Inputs use 16px text** (`text-body`) so iOS doesn't zoom.
9. **Colour is never the only signal.** Tags and statuses carry text; errors carry an
   icon and a message.
10. **Focus is always visible:** a 2px `focus` outline with a 2px offset.
11. **Numbers line up:** the body sets `tabular-nums` for prices, quantities, SKUs and VAT.

## Tokens

### Colour

Each token has a light and a dark value. Utilities: `bg-*`, `text-*`, `border-*` and so on.

| Token | Light | Use |
| ----- | ----- | --- |
| `bg` | `#FFFFFF` | Page canvas (guide: Background) |
| `surface` | `#FFFFFF` | Cards, menus, dialogs |
| `panel` | `#F3F3EF` | Product photo frames, input wells, alternate sections (guide: Panels) |
| `panel-warm` | `#FBF3E4` | Warm highlight panels (guide: Warm panels) |
| `surface-hover`, `surface-press` | `#EBECE6`, `#E2E3DC` | Hover and pressed fills on neutral controls |
| `border`, `border-strong` | `#E3E4DD`, `#C8CAC1` | Dividers and card outlines (guide: Dividers); stronger control outlines |
| `fg` | `#191A18` | Main text (guide) |
| `muted` | `#5D605A` | Captions, secondary text (guide) |
| `primary`, `primary-hover`, `primary-press` | `#FFCE20`, `#FFDB54`, `#F2C000` | Primary purchasing buttons |
| `on-primary` | `#191A18` | Text and icons on yellow |
| `primary-soft` | `#FBF3E4` | Selected and highlighted fills |
| `primary-ink` | `#7A5C00` | Brand-coloured text and icons |
| `ink`, `ink-hover`, `on-ink` | `#191A18`, `#2A2B28`, `#FFFFFF` | Dark bars and cards: announcement bar, All Categories trigger, dark promo cards, best-seller tag |
| `trade`, `on-trade` | `#FFF3B0`, `#191A18` | Trade-exclusive tag |
| `focus` | `#375FC1` | Keyboard focus (guide) |
| `success` (+`-soft`, `on-`) | `#166534` | New / in stock, success messages |
| `danger` (+`-soft`, `on-`) | `#B91C1C` | Genuine discount, errors |
| `warning` (+`-soft`) | `#92400E` on `#FEF3C7` | Low stock, warnings |
| `glass`, `glass-border`, `glass-ink` | `rgb(255 255 255 / .88)`, `rgb(255 255 255 / .65)`, `rgb(25 26 24 / .9)` | Frosted surfaces (used through `.glass` and `.glass-ink`) |
| `overlay` | `rgb(25 26 24 / .45)` | Backdrop behind drawers and dialogs |

### Type

Fonts: **Archivo** (variable, so the guide's 450/640/650 weights render exactly) for
everything; **Fraunces** (variable, with optical sizing) Bold for page and section titles.
`h1` and `h2` default to Fraunces 700; set the size with a `text-*` role.

The guide gives each size at 390px and 1440px. Between those widths the size and line
height scale smoothly (CSS `clamp()`), and they stop at the guide's values outside that
range. Each role utility sets size, line height and weight.

| Utility | Font | 390px | 1440px | Weight | Use |
| ------- | ---- | ----- | ------ | ------ | --- |
| `text-h1-home` | Fraunces | 50/51 | 94/96 | 700 | Homepage H1 |
| `text-h1-catalogue` | Fraunces | 46/47 | 79/80 | 700 | Catalogue H1 (category, brand, collection, search) |
| `text-h1-product` | Fraunces | 41/43 | 67/69 | 700 | Product page H1 |
| `text-h2` | Fraunces | 32/33 | 51/52 | 700 | Section titles |
| `text-h3` | Archivo | 18/20 | 23/26 | 650 | Product card titles |
| `text-h4` | Archivo | 17/23 | 18/24 | 650 | Subheadings |
| `text-h5` | Archivo | 16/22 | 16/22 | 640 | Group titles |
| `text-h6` | Archivo | 14/20 | 14/20 | 600 | Small headings |
| `text-body` | Archivo | 16/23 | 16/23 | 450 | Body text (the default) |
| `text-caption` | Archivo | 16/20 | 16/21 | 450 | Card captions (with `text-muted`) |
| `text-label` | Archivo | 17/24 | 17/24 | 640 | Form labels |
| `text-button` | Archivo | 16/20 | 16/20 | 600 | Standard buttons |
| `text-add-to-list` | Archivo | 16/20 | 18/22 | 600 | The "Add to job list" button |

Nothing is smaller than the guide's smallest size, H6 at 14px. For things the guide
doesn't cover (pills, badges, table headers, meta lines, eyebrows) use `text-meta`: H6's
14/20 without its weight, set with `font-text`, `font-medium` or `font-strong`.

| Utility | Size | Use |
| ------- | ---- | --- |
| `text-meta` | 14/20 | Pills, badges, counts, table headers, dates and other meta lines |

Body copy is `text-body` and muted helper text is `text-caption` (with `text-muted`),
both 16px, as the guide says. The Stitch screens' 11–14px sizes map onto these roles
(see [Translating Stitch classes](#translating-stitch-classes)).

H4–H6 are marked in the guide as "suggested styles for future pages"; use them where a
design shows that level of heading.

### Shop tokens

| Token | Value | Use |
| ----- | ----- | --- |
| `h-header`, `top-header` | 120px on phones (two rows), 80px from `sm` | Sticky header height; the category rail sticks below it |
| `rail` (spacing) | 78px | Category rail band (used in `scroll-padding-top` and the mega menu's height) |
| `min-h-hero` | 544px | Home hero and featured range from `lg`; family and counter panels from `md` |
| `xs:` | 385px | The VAT switch's halves widen a little from here |
| `hd:` | 1320px | The header's account tools show labels beside their icons (icons only from `lg`) |
| `--bottom-nav-h`, `h-bottom-nav`, `pb-bottom-nav-safe` | 64px below `lg`, 0 from `lg` | The mobile bottom bar, and the room the page and toasts leave for it |
| `tax-inc:` | `<html data-tax="inc">` | Styles for "prices shown Incl. VAT" (the VAT switch's selected half) |
| `.tax-ex`, `.tax-inc` | CSS | Every price is rendered in both; `data-tax` shows one (`src/lib/shop/tax.js`) |
| `grid-cols-showcase` | 1fr / 1.15fr / 0.95fr | Featured range from `lg` |
| `grid-cols-mega` | 0.8fr / 1fr / 1.35fr | Mega menu from `md` |
| `mega-scroll` | max height to the window | The mega menu scrolls inside the window |
| `animate-appear` | 0.6s fade and 12px lift | Sections and cards arriving (spec 2, "appear"); still with reduced motion |
| `bg-selected`, `text-on-selected` | ink / white; light / near-black in dark | Selected markers: VAT switch, filter tabs, tab underline, grid/list switch, option chips, a switched-on Compare. Ink alone was nearly invisible on dark panels |
| `pressable` | utility | Press feedback: scales to 0.96 while pressed (pointer, Space or Enter). On every button helper and clickable control |
| `max-h-sheet`, `h-sheet`, `max-h-dialog`, `pb-safe` | utilities | Dialog sizes: phone sheets stop 40px short of the top; centred dialogs keep a margin; the home-bar inset |
| `.glass-soft`, `--glass-soft` | white 55% (light), `#1C1D1B` 60% (dark), 18px blur | Product detail cards and controls over yellow panels and photos; falls back to `surface` without backdrop-filter |
| `.theme-icon-*` | CSS | The theme switch's sun ⇄ moon morph, keyed on `[data-theme]` |
| `.print-only` | CSS | The printed job list |

### Shape, elevation, layout and motion

| Group | Tokens |
| ----- | ------ |
| Radius | `rounded-sm` 6, `rounded` 10, `rounded-md` 12 (buttons, inputs), `rounded-lg` 16, `rounded-xl` 20 (product cards), `rounded-2xl` 24, `rounded-3xl` 28 (hero bento cards, Quick Order modal), `rounded-full` |
| Elevation | `shadow-card` (cards), `shadow-pop` (menus, popovers, toasts), `shadow-modal` (dialogs, drawers), `shadow-glass` (glass surfaces) |
| Glass | `.glass` (light frosted), `.glass-ink` (dark frosted); both fall back to solid surfaces without `backdrop-filter` |
| Widths | `max-w-page` 1440, `max-w-wide` 1760 (catalogue grids), `max-w-prose` 820 (policy and article text) |
| Margins | `.px-page`: 16px on phones, 48px from `lg`. `py-section` / `gap-section`: 64px between sections |
| Breakpoints | Tailwind defaults (`sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536) plus `3xl` 1920 |
| Grid | Product grids (Stitch): 2 columns on phones, 3 from `md` (768), 5 from `xl` (so at 1440), 6 from `3xl` (1920) |
| Motion | `duration-150` state changes, `duration-180` hover menus, `duration-220` modals, `duration-260` drawers, all with `ease-brand`. In JS use `src/lib/motion.js`. Animate only transform, opacity and colour. Product images scale to 1.03 on hover |

The Tailwind spacing scale (4px steps) already matches the Stitch gutters (4, 8, 12,
16, 24), so use the normal spacing utilities.

## Translating Stitch classes

Map by **role**, not by pixel size: a Stitch `title-md` used as a group heading is
`text-h5`, not "16px".

| In the Stitch HTML | Use |
| ------------------ | --- |
| `bg-primary`, `text-on-primary`, `hover:bg-primary-hover` | same names (`bg-primary-pressed` → `bg-primary-press`) |
| `bg-primary-soft` | `bg-primary-soft` |
| `bg-trade-badge text-on-trade-badge` | `bg-trade text-on-trade` |
| `bg-surface` / `bg-white` | `bg-surface` (or `bg-bg` for the page) |
| `bg-surface-secondary`, `bg-[#F5F5F7]`, `bg-[#FAFAFA]` | `bg-panel` |
| `bg-brand-black`, `bg-surface-dark`, `bg-charcoal` | `bg-ink` (`hover:bg-ink-hover`); text on it `text-on-ink` |
| `text-on-surface`, `text-brand-black`, `text-[#111111]` | `text-fg` |
| `text-text-secondary` | `text-muted` |
| `border-outline` | `border-border` |
| `text-error`, `bg-error` | `text-danger`, `bg-danger text-on-danger` |
| `text-success`, `bg-success` | `text-success`, `bg-success text-on-success` |
| `text-warning`, `bg-warning-soft` | `text-warning`, `bg-warning-soft` |
| `.glass-white` / `.glass-dark` | `.glass` / `.glass-ink` |
| `shadow-card`, `shadow-modal`, `shadow-glass` | same names |
| `shadow-sm` | `shadow-card` |
| `shadow-lg`, `shadow-xl` | `shadow-pop` |
| `shadow-2xl` | `shadow-modal` |
| `font-display` / Poppins, `font-headline` / Manrope, `font-fraunces` on a page or section title | `<h1>`/`<h2>` with the matching `text-h1-*` / `text-h2` role |
| Poppins / Manrope / Inter anywhere else (prices, KPIs, labels) | Archivo (the default) with the matching role |
| `text-display-lg` | `text-h1-home` on the homepage, otherwise the page's H1 role |
| `text-headline-lg` / `-md` | H1 role of the page type, or `text-h2` for sections |
| `text-headline-sm`, `text-title-lg` | `text-h3` (cards) or `text-h4` (subheadings) |
| `text-title-md`, `text-title-sm` | `text-h5` |
| `text-body-lg` | `text-body` |
| `text-body-md`, `text-[14px]` | `text-body` |
| `text-body-sm`, `text-[13px]` | `text-caption` |
| `text-label-lg` | `text-body font-strong` |
| `text-label-md` | `text-caption font-medium` |
| `text-label-sm`, `text-[12px]` | `text-meta font-medium` |
| `text-label-xs`, `text-[11px]` | `text-meta font-strong` |
| Button text | `text-button` (`text-add-to-list` on "Add to job list" / "Add to Basket" buttons that the guide's role covers) |
| `rounded-[6px]` … `rounded-[28px]` | `rounded-sm` 6, `rounded` 10, `rounded-md` 12, `rounded-lg` 16, `rounded-xl` 20, `rounded-2xl` 24, `rounded-3xl` 28 |
| `max-w-[1440px]` | `max-w-page` |
| `max-w-[1760px]`, `max-w-[1640px]` | `max-w-wide` |
| `max-w-[820px]` | `max-w-prose` |
| `px-4 lg:px-12` page gutters | `px-page` |
| `material-symbols-outlined` spans | an icon component from `@/components/icons` |
| `duration-state-change` / `hover-menu` / `modal-enter` / `drawer-enter` | `duration-150` / `180` / `220` / `260` with `ease-brand` |

A Stitch value that fits none of these is a new token: add it to `globals.css` with a
light and a dark value and to this document, or ask if it looks like a design mistake.

## Themes

Light, dark and System, chosen per device (ADR 0003). The style guide and the designs
are light only, so the dark values are derived. They are warm dark greys built from the
guide's `#191A18`, with the same yellow and a lighter focus blue, and are contrast-checked
to WCAG AA (figures in the `globals.css` comment).

- An inline `<head>` script (`src/lib/theme/constants.js`) sets `data-theme` on `<html>`
  before first paint; `ThemeSync` keeps it in sync. The preference is saved in
  `localStorage` (`bbew-theme`). It is never a cookie: reading cookies in the root layout
  would make every page dynamic.
- Style per theme with tokens, `dark:` or `[data-theme]` selectors. Never branch on
  `useTheme()` for anything visible before hydration.
- `setTheme(preference, { origin })` reveals the new theme as a growing circle (View
  Transitions API), instantly when that isn't supported or reduced motion is on.
- The light/dark switch (`src/components/ui/ThemeToggle.js`, the admin's morphing sun and
  moon) sits in the header: beside the VAT switch and the Basket icon below `lg`, and between
  Sign in and the Basket button from `lg`. Its first press saves an explicit choice; until
  then the site follows the device.

## Interaction patterns

The storefront uses the same interaction patterns as the admin's UI kit
(BBEW-Admin-Frontend `/ui-kit`), at the owner's request (20/12/2026), so the two apps
feel like one system. `/ui-kit` here shows them all in one place (not linked, not
indexed). Springs and variants live in `src/lib/motion.js` (`spring`, `slideVariants`,
`listItemVariants`); everything honours reduced motion.

| Pattern | Component | Where it is used |
| ------- | --------- | ---------------- |
| Mobile bottom bar | `BottomNav` | Below `lg`: Home, Products, Quick order, More, with a sliding marker (Basket is in the header) (the admin's bottom nav) |
| Button press (0.96) | `pressable` + `PressFeedback` | Every button and clickable control |
| Expanding button | `ExpandingButton` | Basket line Remove |
| Magnetic button | `Magnetic` | Hero "Shop the range" (mouse and trackpad only) |
| Tab indicator slider | `Tabs` | Product page tabs, category filters |
| Directional slide | `SlidePanels`, `slideVariants` | Product page tab content, the featured range carousel (which also swipes) |
| Number counter | `NumberCounter` | Basket totals (money is only animated, never calculated) |
| Icon morphing | `IconSwap`, `MenuMorphIcon`, `ThemeIcon`, `SortArrowIcon` | Add → tick, Compare on/off, the menu button, the theme switch |
| Expanding card / accordion | `ExpandableCard`, `Disclosure` | "See you at the counter" questions |
| Animated sorting and filtering | `ProductGrid` | Listing and trade essentials |
| Animated undo | `listItemVariants` + toast Undo | Basket lines; the Undo reverses only its own change |
| Sheets, drawers and toasts | `Dialog`, `Toast` | All dialogs: bottom sheets on phones (drag the header down to close), centred or right drawers from `sm`; toasts stack, show a draining bar and pause on hover |
| Dropdown lists | `Select` (`variant` `field` or `toolbar`) | Listing brand and sort, Compare's product picker. Ported from the admin: a floating list from `lg` that flips above when there's more room, a bottom sheet with a heading below `lg`, a tick on the chosen option, the chevron turns; keyboard as a select-only combobox. No native `<select>` in the shop |
| Figure cards | `KpiGrid` | UI kit only (no shop screen has figures yet) |

## Icons

Thin **Lucide** line icons with a **1.75 stroke**, round caps and joins, as the build
spec and its reference build use (ADR 0008). Import them only from
`src/components/icons/index.js`. They are generated from `lucide-static` into
`src/components/icons/generated.js` by `scripts/generate-icons.mjs`: to add one, add it
to the script's list and run `pnpm icons`; never edit the generated file. Large
placeholder art passes `strokeWidth={1.25}` so the line doesn't grow heavy. Brand marks
(Instagram, Facebook, WhatsApp) are not in Lucide: they are single-colour 24px components in
`src/components/icons/brand.js`, drawn to match the designs and exported from the same
index. Icons are 1em square and use `currentColor`, so size them
with `size-*` or the surrounding text size (the designs mostly use 18–24px) and colour
them with `text-*`.

## Voice

From the Stitch design system: **British English**; prices in **GBP with two decimals**
(`£12.50`) and always an explicit **`Incl. VAT` / `Excl. VAT`** label; UK metric units
(`mm`, `m`, `kg`, `W`, `A`, `V`, `IP65`); dates as **`DD/MM/YYYY`**; UK postcodes
(`SW1A 1AA`); direct, verb-led action labels (`Quick Order`, `Add to Basket`,
`View Details`, `Compare`, `Apply for Trade Account`); no hype or fake countdowns. Use
`formatMoney`, `vatLabel` and `formatDate` from `src/lib/format.js`.

## Departures from the designs

Record every place a built screen differs from its design, and why.

| Screen | Departure | Reason |
| ------ | --------- | ------ |
| (all) | Colours, fonts, type scale and weights follow the style guide | ADR 0002 |
| (all) | Dark theme added | ADR 0003 |
| Shop | Home, listing and product pages follow the owner's build spec, not the Stitch storefront, explore and product pairs | Owner's instruction (20/12/2026); see [Sources](#sources-and-authority) |
| Shop | The category filter tabs, the open category rail item and the active mega menu row are yellow, as in the spec ("active = yellow") and its reference build; option chips and the VAT switch stay ink | Owner's instruction to match the reference recording (20/12/2026). An exception to rule 3 |
| Shop | The category rail sits under the header from the start on every shop page, the home page included, and stays stuck there on a frosted band (`glass-band`, no shadow); the header drops its bottom border (`rail-docked:` variant), so the two read as one block. Its items spread across the bar; only All categories and Offers keep icons | Owner's instruction (27/12/2026), replacing the rail that waited at the bottom of the window as in the reference recording |
| Shop | On the home page from `lg` (`stage:` variant) the hero and the featured range share one place pinned under the rail: over 60% of a window's height (`stage-hold`) scrolling itself fades the first into the second, and once the second is fully in the page scrolls on. Below `lg`, in windows under 608px tall and with reduced motion they are stacked | Owner's instruction (27/12/2026). The panels are taller than a phone screen, so pinning them there would hide part of each |
| Shop | Shop by brand opens three columns like the category menu: brands, the chosen brand's products, its popular products | As in the reference recording |
| Shop | Every shop dialog has the yellow header band (Basket already had it): Quick order, Compare, Trade account, Sign in, Menu | As in the reference recording |
| Shop | From `hd` the header's account tools show the label under the icon | As in the reference recording |
| Shop | "Visit the trade counter" (home) stays yellow | The spec's one non-purchase yellow button, on an ink panel; kept as specified |
| Shop | The featured range panel has no radial highlight | No gradients (rule 2) |
| Shop | The featured range's specifications card, its option chips, arrows and dots are frosted (`.glass-soft`); the hero's hotspot is `.glass-ink`; round buttons over product photos (Compare, zoom, remove from compare) use the `glass` icon-button variant | Owner's instruction (20/12/2026), replacing the earlier solid cards; contrast checked (5.3:1 muted, 14:1 body text on the yellow; 8.8:1 on the hotspot) |
| Shop | The mega menu is solid `surface`, not glass | The rail band behind it is glass; a nested backdrop-filter only sees inside its parent, so the page showed through unblurred |
| Shop | Yellow panels (hero, featured range, "Can't see the part?") keep the light palette in both themes (`data-theme="light"`) | Dark text and white cards on the brand yellow stay legible; as the old coming soon page did |
| Shop | Icons are Lucide line icons at a 1.75 stroke, as the spec asks (earlier: Material Symbols) | Owner's instruction (20/12/2026), ADR 0008 |
| Shop | Product photos, the hero scene, the family and warehouse photos are placeholders (panel colour and an icon) | The files aren't in the project ([MISSING_ASSETS.md](MISSING_ASSETS.md)) |
| Shop | Price labels say "Incl. VAT" / "Excl. VAT" (spec: "inc VAT" / "ex VAT") | Voice rules; also the draft's wording |
| Shop | Large prices (featured card, product page) are Fraunces Bold at `text-h2` | The guide has no price role; Archivo can't take 700 by rule 4 |
| Shop | Basket, quick order and the product page's total come from the pricing service, not from `price × qty` in the page | Money is never calculated in the frontend; the mock stands in for `POST /pricing/calculate` |
| Shop | Sign in has no preview form; it says online accounts aren't open and offers the phone and the counter | Auth rules: no names or tokens kept in the browser; the cookie session isn't built yet |
| Shop | Mobile first, as in the admin: below `lg` a bottom bar (Home, Products, Quick order, More) with a sliding yellow marker replaces the header's menu button; More opens the Menu. Basket is not in the bar: below `lg` it is an icon with its count beside the header's theme switch, and below `sm` the VAT switch is smaller (32px, 14px labels, the guide's smallest size; each half keeps a 44px tap area) | Owner's instructions (20/12/2026). The second build spec's phone header (spec 10A) was used as the idea: logo and VAT switch on row one, search on row two |
| Shop | The account tools have icons (Trade account: briefcase, Quick order: clipboard list, Compare: columns, Sign in: user); icon-only with tooltips from `lg`, with labels from `hd` | Owner's instruction; the spec's labels alone don't fit beside search below 1320px |
| Shop | The Menu is a two-column grid of icon tiles (account tools, then All products, Our family, Trade counter and Call us), opened as a sheet; the VAT and theme switches stay in the header | Spec 10A's two-column menu, kept in the current sheet pattern |
| Shop | Icons on the rail (categories, Shop by brand, Clearance), the footer (Call, Back to top), dialog and empty-state buttons | Owner's instruction: relevant icons where they help |
| Shop | Product grids: 2 columns, 4 from `lg` (home); 2 / 3 / 4 on the listing (Stitch: 2 / 3 / 5) | Spec 4.4 and 10 |
| Shop | Footer logo is the black logo shown white (spec: white and yellow) | Only the black PNG exists (open question #5) |
| Shop | Interaction patterns from the admin UI kit (press feedback, sliding tab markers, directional slides, sheets, toast countdown, icon morphs, animated sorting and undo) | Owner's instruction (20/12/2026); see [Interaction patterns](#interaction-patterns) |
| Shop | Dialogs are motion panels (bottom sheets on phones) instead of native `<dialog>` elements | To match the admin's sheets and drag-to-close; focus trap, Escape and focus return are kept |
| Shop | A light/dark switch in the header | The site only followed the device before, so visitors couldn't change it; no design shows one |
| Shop | Selected markers use `selected` (light in dark theme) instead of ink | Ink on dark panels was almost invisible |
| Not found | Rail, a message, Browse products and Home, from existing tokens | No design; needed for removed addresses such as `/contact` |
| Customer enquiries | `/customer-enquiry` has no design: a heading, a count, a Download Excel button and a plain table, built only from existing tokens | Internal, temporary page the owner asked for until the admin takes enquiries (backend request #4); not for customers |
| Account | The sidebar shows only on hub pages (overview, the section lists, notification preferences, profile); detail and flow screens are full width with a back button (`BackBar`) | As in the designs: 021–029, 034, 043, 050, 051, 053, 055, 061, 065, 069–071 have the sidebar, the rest a back link in their header |
| Account | The Stitch account header (Menu button, logo, context pill, page actions) is not used: the site header stays, the context pill sits at the top of the sidebar (or above the strip on phones), and the page actions move into the page heading or `BackBar` | One header across the shop; the Stitch header duplicates it |
| Account | Below `lg` a scrolling strip of section pills with a sliding marker replaces the sidebar's Menu toggle | Mobile first and the admin's sliding marker pattern; the Stitch Menu button opens an off-canvas list the site has no pattern for |
| Account | Page titles (`text-headline-md`) are H1 at `text-h2`; figure tiles use Fraunces `text-h2` | Style guide type scale (rule 4); same as large prices |
| Account | Status pills: panel background with coloured text (`StatusBadge` soft), or an outline pill where the design draws one; never a yellow fill. In-progress states use `primary-soft` | Yellow is for actions (rule 3); the designs mix several pill styles for the same state |
| Account | Account dialogs (rename, duplicate, delete basket; delete address) use the shop dialog with its yellow header band | The shop's dialog rule above; Stitch draws a plain centred card |
| Account | Orders by status (023–029) is one page with filter chips; the quotation steps (038–041), saved basket steps (044, 048, 049) and returns timeline (060) live inside their detail page | One address per record; the chip or step changes the view without a new page |
| Account | No product recommendations on the overview | They are separate designs (recommendations screens) with no route yet |
| Account | Invoice and credit note lines show unit net, VAT and line net, without a per-line gross | Money is never calculated in the frontend; the backend sends no line gross |
| Account | Address postcode lookup says it isn't available yet; the manual fields are used | No lookup API (open questions) |
| Account | Saved quick orders open the Quick order dialog with the list's codes filled in (`openDialog('quick', { text })`) | The dialog is how the shop does quick order; the design links to a page |
| Account | Change email (073) and change password (074) are pages with a centred card, not dialogs; the password rule says `PASSWORD_MIN` (10) characters, not 12 | The designs are full pages; the minimum is the backend's rule (`src/lib/config.js`) |
| Account | "Sign Out" on Profile & Security goes to Sign in | The cookie session and its logout call aren't built (open questions) |
| Account | The context switch (100) marks the context you came from as active (`?current=business` from the trade portal) | There is no stored "active context" yet; the trade and personal portals are separate routes |
| Account | New account primitives in `src/features/account/ui.js` (Panel, AccountHeader, BackBar, FilterChips, Notice, DocumentSheet…), and `danger` / `dangerOutline` button variants | `cn` doesn't merge Tailwind classes, so variants replace class overrides |
| (all) | Text is never smaller than 14px (the guide's H6). Stitch's 11–13px pills, meta lines and helper text use `text-meta` (14/20) or `text-caption` (16), and its 14px body copy uses `text-body` (16/23) | Owner's instruction to follow the style guide's type scale (21/12/2026) |
