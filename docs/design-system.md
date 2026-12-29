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
and uses Material Symbols instead of lucide icons.

## Rules

1. **Tokens only.** No raw hex, `rgb()`, arbitrary sizes (`text-[15px]`, `rounded-[14px]`,
   `max-w-[1440px]`) or raw `shadow-*` values in components.
2. **No gradients** (the designs have none). **Shadows only** through `shadow-card`,
   `shadow-pop`, `shadow-modal` and `shadow-glass`. Depth comes first from 1px `border`
   lines and surface steps (`surface` on `panel`).
3. **Yellow is a fill, never text on white.** `bg-primary text-on-primary`, `hover:bg-primary-hover`.
   Brand-coloured text and icons use `text-primary-ink`. Yellow is reserved for the
   primary purchasing actions (Quick Order, Add to Basket, Add to job list, search
   submit), as in the designs. Keep the rest of the UI neutral.
4. **Weights come from the type role.** `text-h3`, `text-button` and the rest set the
   guide's weight themselves. Explicit weights are only for the dense sizes:
   `font-text` (450), `font-medium` (500), `font-strong` (600). Never `font-normal` (400)
   for Archivo text, and `font-bold` only on Fraunces titles.
5. **Glass only where the designs put it:** sticky header, category mega menu, sticky
   filter / VAT toolbar, Quick Order modal frame, basket drawer, comparison tray. Never
   behind specifications, prices or product photos.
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
| `primary-deep` | `#EEBB00` (both themes) | Coming soon page: swooshes and B marks on the yellow panel |
| `glass-bright`, `glass-bright-border` | `rgb(255 255 255 / .42)`, `rgb(255 255 255 / .75)` (both themes) | Coming soon page: clear frosted glass (used through `.glass-bright`) |
| `panel-warm-mark` | `#FFFAEB` (dark `#352D14`) | Coming soon page: B mark on the warm panel |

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

Dense sizes from the Stitch scale, for things the guide doesn't cover (badges, table
cells, helper text, meta lines). Set their weight with `font-text`, `font-medium` or
`font-strong`.

| Utility | Size | Stitch role |
| ------- | ---- | ----------- |
| `text-small` | 14/22 | body-md, label-lg |
| `text-xsmall` | 13/18 | body-sm, label-md |
| `text-tag` | 12/16 | label-sm |
| `text-micro` | 11/14 | label-xs |

H4–H6 are marked in the guide as "suggested styles for future pages"; use them where a
design shows that level of heading.

### Coming soon and contact page tokens

The coming soon page (`/`) and the contact page (`/contact`) are built from
[bbew-coming-soon.html](bbew-coming-soon.html) and [bbew-contact.html](bbew-contact.html).
Their text uses the guide's type scale above (Fraunces titles, Archivo everything else).
Behind the yellow areas they keep the brand shapes from the earlier draft
([Coming_Soon_Draft_1.pdf](Coming_Soon_Draft_1.pdf)): the large B marks and the three
thick swooshes (`src/components/layout/brandShapes.js`).

| Token | Value | Use |
| ----- | ----- | --- |
| `primary-deep` | `#EEBB00` | B marks and swooshes on yellow |
| `panel-warm-mark` | `#FFFAEB` | The B mark on the warm sign-up panel |
| `.glass-bright` (+ `glass-bright-border`) | white 42%, blurred | Logo strip, sign-up card |
| `grid-cols-coming-soon` | 1.25fr / min 330px 0.9fr from `md`; 1.62fr / min 360px 0.92fr from `lg` | Hero: yellow panel and sign-up panel |
| `min-h-hero` | 660px | The yellow panel's height from `lg` |
| `grid-cols-contact-intro` | 1.1fr / min 260px 0.9fr | Contact title beside its intro copy, from `md` |
| `grid-cols-contact` | 1fr / 286px | Contact form beside the call card, from `lg` |
| `rounded-4xl` | 34px | The contact card (28px, `rounded-3xl`, on phones) |

Type roles used there: hero H1 `text-h1-home`; COMING SOON `text-h1-catalogue`; contact
H1 `text-h1-product`; section titles `text-h2`; card titles (benefit cards, "Talk it
through.") `text-h3` in Archivo; form labels `text-h6`; eyebrows, hints and fine print
`text-micro`.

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
| `text-body-md`, `text-[14px]` | `text-small font-text` |
| `text-body-sm`, `text-[13px]` | `text-xsmall font-text` |
| `text-label-lg` | `text-small font-strong` |
| `text-label-md` | `text-xsmall font-medium` |
| `text-label-sm`, `text-[12px]` | `text-tag font-medium` |
| `text-label-xs`, `text-[11px]` | `text-micro font-strong` |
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
- Where the toggle sits is a design question for the header design (not decided).

## Icons

Material Symbols **Outlined, weight 300**, as the designs use (ADR 0004). Import them
only from `src/components/icons/index.js`, which re-exports SVG files from
`@material-symbols/svg-300`. Brand marks (Instagram, Facebook, WhatsApp) are not in
Material Symbols: they are single-colour 24px SVGs in `src/components/icons/brand/`,
drawn to match the designs and exported from the same index. Icons are 1em square and use `currentColor`, so size them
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
| Coming soon, contact | Type follows the style guide, not the HTML designs: Fraunces only for H1/H2 and the 200+ figure (Fraunces Bold at the guide's H1 product size, 41 → 67px, by the owner's choice); card titles in Archivo, sizes from the guide's roles, nothing under 11px (`text-micro`) where the designs go down to 7–10px | Owner asked for the typography rules to be followed; legibility |
| Coming soon, contact | The yellow backgrounds keep the draft's two B marks and three thick (26.75pt) swooshes in `primary-deep`, and the warm sign-up panel its large B mark, instead of the designs' faint cable lines | Owner's request |
| Coming soon, contact | No gradients: the designs' radial highlights, gradient sign-up card, map vignette and moving sheen are left out; their custom shadows use `shadow-glass`, `shadow-pop` and `shadow-modal` | ADR 0007 |
| Coming soon, contact | Focus is the guide's blue ring, not the designs' ink or yellow outline | Style guide |
| Coming soon, contact | Icons are Material Symbols (call, notifications, north east, request quote, package, help, home, location, asterisk) in place of the designs' inline SVGs and ↗ characters | ADR 0004 |
| Coming soon, contact | Light palette in both themes (`data-theme="light"`) | Owner's request: the brand yellow and warm panels stay light in dark mode |
| Coming soon | "200+ trade companies trust BBEW" sits centred above the logo strip instead of inside it; the strip holds only the logos, centred; the logos are the supplier files, not the design's typed wordmarks, always on one line with equal gaps, scaling with the strip (about 16px tall on phones, 35px on desktop); Shelly and WAGO are added, and every logo is shown in black | Owner's request; real logos (open question #5) |
| Coming soon, contact | Header logo is the earlier BBEW logo (`bbew-old-logo.png`), not the design's mark and typed wordmark | Owner's request |
| Coming soon, contact | Headers stick to the top. On contact it is a light bar at every scroll position (see the header row below) | Owner's request |
| Coming soon, contact | The swooshes stay plain solid strips in `primary-deep`. They slide in on arrival, then one gentle wave keeps travelling along all three together (they bend a few points either side of their line, crests lined up across the band, 5.6s a cycle). Drawn in the browser only while on screen; still with reduced motion | Owner's request |
| Coming soon, contact | Eyebrows have no rule in front; "Website rebuild in progress" chip, the "One less trip" lines, the benefit card numbers and the dash in the benefits intro are removed | Owner's request |
| Coming soon, contact | Redirect and send buttons use the Material Symbols send (paper plane) icon instead of arrows | Owner's request |
| Coming soon | The submit button sits inside the email field | Owner's request |
| Coming soon | In "From the counter to the screen." a small yellow circle follows the mouse (spring, mouse only, not with reduced motion), replacing the design's fixed circle | Owner's request |
| Coming soon | The bell in "Get launch updates" swings like it's ringing while the heading is hovered | Owner's request |
| Coming soon | The "Less searching" cards play as a scroll-linked stack (after Framer's Scroll Card Stack): the section pins for 250svh (`h-card-stack`) and the cards rise in tilted and pile up in one centred stack (560px wide): yellow first, then "Find the right range" lands on it, then "Talk it through" lands on that. Each card under the top one sits back 22px higher and 5% smaller per card above it, so their top edges peek out. They stay piled; they don't spread into the design's row. Only the top card takes clicks; clicking the peeking edge of a lower card, or tabbing to its link, scrolls back to where that card is on top. Only when the `stack:` variant matches (from 768px wide, 528px tall, no reduced motion); otherwise the cards reveal as before. On phones the cards stack as a deck instead: yellow first, each card sticks under the header 12px lower than the last and the next slides over it. Card colours unchanged | Owner's request |
| Coming soon | Responsive fixes the HTML doesn't cover: partner logos sit in a three-column grid and shrink to fit, so they stay on one row from 320px; the launch steps show their state under the text below 640px; the final "Get launch updates" button is full width and never wraps on phones; section headings use `text-balance`; tighter sign-up card and benefit card padding on tablets; on very wide screens the sections below the hero stop at 100rem and centre (`px-wide`) | Owner's request: responsive at all sizes |
| Contact | Below 640px the header shows the Home icon and "Call" only (labels kept for screen readers) so the logo keeps its size, and the three starting points stack as full-width rows | Owner's request: responsive at all sizes |
| Contact | The header's "Home" label is `text-button` (16px) instead of the design's 11px, to match its 24px icon | Owner's request |
| Contact | The header is the home page header's cream bar (`bg-panel-warm`, hairline under it) at every scroll position, not the design's clear-over-yellow header, and Home and Call are dark (`bg-ink`) buttons. Hover splash on Send to the BBEW team (ink spreads from the pointer, label turns yellow) and on the header Home and Call buttons (yellow spreads in, label and the call dot turn ink). Mouse and pen only; `useSplash` in `src/features/contact/splash.js` | Owner's request |
| Contact | The "Talk it through" call card tilts in 3D towards the mouse (up to 10°, spring-smoothed, flat again when the mouse leaves), as well as the design's small lift on hover. Mouse only, not with reduced motion; `useTilt` in `ContactView.js` | Owner's request |
| Contact | Lighter shadows: the card and call card use `shadow-card`, the map chips `shadow-glass` | Owner asked for less shadow |
| Coming soon | The footer shows the earlier BBEW logo (`bbew-old-logo.png`), in white, instead of the B mark | Owner's request |
| Coming soon | Instagram and Facebook links under the sign-up, styled from the design's `.social-row` CSS (which its markup doesn't use), 56px instead of 40px | Owner asked to keep the social links, larger |
| Coming soon | The design's note "Brand names shown as visual examples…" is left out | A note to the owner, not page copy |
| Coming soon | The sign-up goes through `launchService` with the consent box required, not an email draft; the privacy note is reworded to match | The design's form and privacy text describe a front-end demo (open question #4) |
| Coming soon | Hero buttons, header Contact us and the email field are at least 44px tall; button text is `text-button` (16px) where the design has 12–13px | Touch targets, style guide |
| Contact | The map is Google Maps (`ShopMap.js`), not the design's Leaflet/OpenStreetMap map. With `NEXT_PUBLIC_GOOGLE_MAPS_KEY` it uses the Maps JavaScript API with the design's pulsing marker: clicking it shows the address, and the whole address box opens Google Maps in a new tab. Without a key, or if Google refuses it, it is Google's keyless embed with Google's own pin. There is no separate "Open in Maps", zoom or recentre button of ours. The strip is 220px tall, 240px from 768px, instead of 132 to 172px: below about 200px the embed freezes. The location chip sits top right, from 640px only, clear of Google's controls | Owner's request: Google Maps, interactive, address box |
| Contact | The page footer shows only the copyright line, without the design's Email and Call links | Owner's request; both are in the card above |
| Contact | Form and call card stack below 1024px (`lg`); the design puts them side by side from 760px | Between 768 and 1024px the three starting points get too narrow beside the call card |
| Contact | Sending goes to the interim enquiry store (`contactService`), not an email draft. The design's fields are kept: starting point (optional, stored as "General enquiry" when none is chosen), name (optional), email and phone as separate fields (at least one needed; the owner asked for them apart), details | Enquiries are kept for the owner at `/customer-enquiry` (backend request #4) |
| Contact | Errors under each field (icon and text), result under the button | The design only uses the browser's own messages |
| Customer enquiries | `/customer-enquiry` has no design: a heading, a count, a Download Excel button and a plain table, built only from existing tokens | Internal, temporary page the owner asked for until the admin takes enquiries (backend request #4); not for customers |
