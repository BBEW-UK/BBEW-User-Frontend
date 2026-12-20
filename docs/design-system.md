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

### Coming soon page tokens

The coming soon page follows its own draft ([Coming_Soon_Draft_1.pdf](Coming_Soon_Draft_1.pdf)),
which uses other typefaces than the guide (see [Departures](#departures-from-the-designs)).
Its tokens are used only there.

| Token | Value | Use |
| ----- | ----- | --- |
| `font-cs-text` | Carlito (metric-compatible with the draft's Calibri), 400 and 700 | All text on the page |
| `font-cs-display` | Teko (closest open match to the draft's Agency FB) | COMING SOON |
| `text-cs-title`, `-split` | 36→56px stacked; →81/97 at 1440 | Page title |
| `text-cs-lead`, `-split` | 18px stacked; →27/32 at 1440 | Lead, trusted-by label, notice |
| `text-cs-display`, `-split` | 96px stacked; →147px (91px caps) at 1440 | COMING SOON |
| `text-cs-ui` | 18/22 | Call us, Contact us |
| `text-cs-label` | 16.5/20 | Get Launch Updates |
| `tracking-cs-coming` | −0.02em | COMING, to match Agency FB's width |
| `border-line` | 1.5px | Outlines (the draft's 1pt strokes) |
| `grid-cols-coming-soon` | 610.9fr / 349.1fr | The draft's two panels, from `xl` |
| `animate-marquee`, `animation-paused` | 32s linear loop; pause | Trusted-by logo strip |

Fonts load in `src/lib/draftFonts.js`, only on the pages built from the draft.

### Contact page tokens

The contact page (draft page 3) sets its card in Archivo and its HOME link in Carlito.

| Token | Value | Use |
| ----- | ----- | --- |
| `text-ct-title` | 22 → 31px, ExtraBold, uppercase | PLACE AN ORDER OR MAKE AN ENQUIRY |
| `text-ct-lead` | 16 → 18px | The line under the title |
| `text-ct-callout` | 20/24 | Prefer to speak to us?, the phone number |
| `rounded-4xl` | 40px | The card |
| `grid-cols-contact` | 1fr / auto / 250px | Fields, divider, call card, from `xl` |

Labels use `text-h6`, buttons `text-button` (Send Enquiry) and `text-h4` (Call Our Team).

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
| Coming soon | Text in **Carlito** and COMING SOON in **Teko**, not the guide's Fraunces / Archivo | The draft is set in Calibri and Agency FB, and the owner asked for the draft to be matched strictly. Calibri and Agency FB can't be served on the web; Carlito is metric-compatible with Calibri (same line breaks and widths), Teko is the nearest open face to Agency FB. The guide's H1 (Fraunces 94px) would not fit the draft's two-line title. Open question #1 |
| Coming soon | SOON in Teko Medium at 91% width | Agency FB Bold is narrower than any Teko weight; this matches its width, weight and spacing |
| Coming soon | Trusted-by strip, Call us pill and email field are clear frosted glass (`.glass-bright` + `shadow-glass`) | Owner's request. The draft fills the strip with a faint yellow-to-cream gradient (not allowed, ADR 0007) and the others with flat white; ADR 0007 doesn't list these surfaces for glass |
| Coming soon | Light palette in both themes (`data-theme="light"` on the page) | Owner's request: the brand yellow and warm panels stay light in dark mode |
| Coming soon | Call us, Contact us, email field and submit button are 44px tall (draft: 41px) | Touch targets (rule 7) |
| Coming soon | Email field text is 16px (draft placeholder: 15px) | iOS zoom (rule 8) |
| Coming soon | "Be the first to know…" note is 11px (`text-micro`), not 9px | Legibility |
| Coming soon | Text in the warm panel is centred on the panel | The draft's lines sit up to 13px either side of centre, a layout slip rather than intent |
| Coming soon | Below 1280px the two panels stack (yellow, then warm) | The draft has one 1440 × 810 frame only (open question #1) |
| Coming soon | Logo strip scrolls endlessly; its first frame is the draft's five logos | The draft repeats Aico and Saxby, which reads as a carousel. Static with reduced motion |
| Coming soon | Sign-up result shown as one line under the field | The draft has no success or error state |
| Coming soon | Entrance animation (0.7–1.4s), longer than the 150–260ms UI presets | Plays once on arrival; transform and opacity only, `entrance` in `src/lib/motion.js` |
| Contact | The map is the owner's Google Maps embed with the place block removed, so Google draws no pin or place card; the draft's yellow BB pin and label sit on top at the map centre (the shop) | Owner asked for the BB pin. The map is a still view (`inert`): pan and zoom happen through "Open in Maps" |
| Contact | Below `sm` the pin label sits to the left of the pin, and the map is 192px tall | On a phone a right-hand label runs into the "Open in Maps" chip, and from about 200px Google adds its own Open in Maps link, satellite toggle and pan control |
| Contact | Card text in Archivo, HOME in Carlito | The draft's card is a picture set in a grotesque like Archivo (the guide's text face); HOME is Calibri, as on page 2 |
| Contact | Inputs, select and buttons are 44px tall (draft: about 34px) on phones, tablets and touch screens; with a mouse from 1280px (`xl:pointer-fine:`) they are the draft's 34px | Touch targets (rule 7) only where there is touch; 16px input text (rule 8) |
| Contact | In windows 760px tall or less (`short:`, from 1280px) the map is 96px (draft 140px) and the gaps between title, fields and card are tighter | Owner asked for the form to fit the screen: with the browser's bars, most laptops show 620 to 760px, and the draft's card is about 680px |
| Contact | From 1280px to 1535px the card keeps 220px each side (draft at 1440: 219px) instead of growing to 1002px | At narrower widths the full-width card ran under the logo |
| Contact | Request types: Order request (draft), Product enquiry, Trade account, Other | The draft shows only the first; the rest were agreed with the owner |
| Contact | Errors under each field (icon and text), result beside Send Enquiry | The draft has no error or success state |
| Contact | Below 1280px the fields, Send Enquiry and the call card stack | The draft has one 1440 × 810 frame only |
| Contact | Light palette in both themes | As the coming soon page |
| Customer enquiries | `/customer-enquiry` has no design: a heading, a count, a Download Excel button and a plain table, built only from existing tokens | Internal, temporary page the owner asked for until the admin takes enquiries (backend request #4); not for customers |
