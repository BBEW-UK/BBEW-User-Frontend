<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## BBEW storefront: project rules

Read `README.md`, `docs/design-system.md` and `docs/architecture.md` before changing code.

- **JavaScript only** (no TypeScript). Next.js App Router with Cache Components,
  Tailwind v4 and `motion/react`. Icons only from `src/components/icons` (Lucide line
  Symbols, ADR 0004).
- **Follow the designs strictly** (ADR 0002). Colours, fonts, the type scale and weights
  come from `docs/BBEW_Website_Style_Guide.pdf`; layout, components, radii, spacing,
  glass, elevation and motion come from the Stitch screens in `docs/designs/`. Build each
  screen from its design file at 390px and 1440px and match it. Don't invent layouts,
  restyle components or add decoration the design doesn't have. Where the two sources
  disagree, the style guide wins. Only depart from a design to fix a real bug or an
  accessibility problem, and record each departure in `docs/design-system.md`.
- **No design work without a design.** If a screen or state has no design, ask; don't
  improvise one.
- **Tokens only:** every colour, radius, shadow, font, size and weight comes from
  `src/app/globals.css`. No raw hex values, arbitrary sizes (`text-[15px]`) or raw
  `shadow-*` values in components. Translate Stitch classes with the map in
  `docs/design-system.md`. No gradients. Shadows only through `shadow-card`, `shadow-pop`,
  `shadow-modal` and `shadow-glass`.
- **Light and dark themes:** every colour token needs a value in both the light and the
  `[data-theme='dark']` block. Style per theme with tokens, `dark:` or `[data-theme]` in
  CSS; never branch on `useTheme()` for anything visible before hydration.
- **Mobile first:** base classes are for phones; add `sm:`, `md:`, `lg:` and so on for
  larger screens. Touch targets must be at least 44px. Wide content scrolls inside a
  `relative overflow-x-auto` box.
- **Voice:** British English, GBP with two decimals and an explicit `Incl. VAT` /
  `Excl. VAT` label, `DD/MM/YYYY` dates (use `src/lib/format.js`), verb-led action labels.
- **Auth:** storefront realm, cookies and CSRF only, handled through
  `src/lib/api/http.js`. Never store tokens in `localStorage` or cookies from
  JavaScript. Never forward browser cookies from server code.
- **Data:** screens get data only through `src/lib/services/*`. Modules the backend has
  not built are mocked (`NEXT_PUBLIC_API_MODE`). Money arrives as decimal strings: format
  it, never calculate with it. Order, payment and fulfilment statuses stay separate, as do
  account type, account status and trade application status.
- **Rendering:** public pages render on the server (SEO); signed-in data loads in the
  browser (ADR 0005). No `Date.now()`, `Math.random()` or `window` during render.
  Transient UI must reset in a `useLayoutEffect` cleanup (because of Activity). Layouts
  must always render `{children}`.
- **motion bug:** don't put `layout` on small controls inside list items that can leave
  (see `docs/known-issues.md`).
- **Don't modify BBEW-Backend or BBEW-Admin-Frontend from this repo.** Record backend
  needs in `docs/api-integration.md` or `docs/open-questions.md`.
- Before finishing, run `pnpm lint` and `pnpm build`.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
