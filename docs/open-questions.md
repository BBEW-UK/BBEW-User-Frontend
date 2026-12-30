# Open questions

Decisions still needed from the project owner. Numbers are referenced from other docs;
don't renumber. When one is answered, record the answer (and an ADR if it is
architectural) and mark it **Answered**.

## Launch

- **#1 Coming soon page design.** **Closed (20/12/2026):** the owner asked for the coming
  soon and contact pages to be removed and the shop built instead. The phone number in
  `src/lib/site.js` is still used (footer, trade account and sign-in dialogs).
- **#3 Indexing before launch.** What is the production domain (`NEXT_PUBLIC_SITE_URL`),
  and when should search engines index the shop? In mock mode the shop pages are
  `noindex` because they show demo products.
- **#4 Launch sign-up.** **Closed (20/12/2026):** went with the coming soon page.
- **#5 Brand assets.** The style guide shows the BBEW logo, but no logo file is in the
  repo. An SVG logo (light and dark), a favicon / app icon, and a default social sharing
  image are needed. The shop uses `public/images/brand/bbew-logo.png` (192 × 76, black), shown white in the
  footer and in dark mode; the spec's footer logo is white and yellow. An SVG logo is
  needed. `src/app/icon.png` is the B mark at 52 × 45 until a proper icon exists.

## Design

- **#2 Phone layouts for single-file designs.** `screen_001` to `screen_100` and the
  grid/list views are mostly desktop designs. Are 390px versions coming? Until they do,
  strict building means asking before each phone layout rather than inventing it.
- **#6 Type scale between 390px and 1440px.** The guide gives two sizes per role. The
  setup scales smoothly between them; the alternative is to switch from the mobile to
  the desktop size at one breakpoint (for example `lg`). Which does the designer want?
- **#9 Derived values to confirm:** the dark palette, the pressed yellow `#F2C000`, the
  hover fills `#EBECE6` / `#E2E3DC`, and keeping Stitch's trade badge `#FFF3B0` and
  status colours where the guide is silent.
- **#10 Numbers font.** The admin uses Poppins for KPI and money figures by the owner's
  choice. The storefront follows the guide (Archivo with tabular numbers) for prices
  and figures. Confirm.
- **#11 Theme toggle placement.** To be settled by the header design.
- **#13 Cookie consent (screen 011).** Which cookies or analytics will the site use, and
  should consent be stored only in the browser or also on the backend?
- **#14 Form control outlines.** The designs' input outlines are below the 3:1 contrast WCAG
  asks for (see `docs/known-issues.md`). Keep the design, or darken them?

## Architecture

- **#7 Prices for signed-in customers.** Public pages render anonymous prices on the
  server; account prices replace them in the browser (ADR 0005). Show anonymous prices
  first, or a price placeholder until the account price arrives?
- **#8 Mock mode and sign-in.** Proposed: mock mode never fakes the customer session
  (sign-in always uses the real backend). The admin, by contrast, has a fake mock
  sign-in. Keep the proposal, or add a mock customer session for demos?
- **#15 Interim enquiry store.** The contact form was removed on 20/12/2026, so no new
  enquiries arrive; the ones already saved stay readable at `/customer-enquiry`. Should
  they be moved to the backend (or downloaded) so the store can be deleted? Until then:
  1. **Hosting.** The store is a file, so the site needs a host with a lasting disk (a
     VPS, or a container with a volume). On serverless hosts such as Vercel each
     enquiry would be lost. Where will the site run?
  2. **Privacy.** The form collects names, phone numbers and emails. The site needs a
     privacy notice that says so, and a rule for how long enquiries are kept (nothing is
     deleted today). The live site must use HTTPS, or the list's password travels in
     the clear.
  3. **Notifications.** Nobody is told when an enquiry arrives; staff must check
     `/customer-enquiry`. Should an email go to the team (needs an email service)?
- **#12 motion version.** This app installed motion 15.0.3; the admin is on 15.0.2 with a
  known projection bug (admin open question #13). Pin both to one version once that is
  decided.

## Product data

- **#16 Product data from the client's workbook.** The product import template and its
  review ([product-data.md](product-data.md)) propose variants, unknown / not-applicable
  values, multi-value specifications, GTINs, packaging levels and more. Which of them ship
  at launch is decided with the backend (admin open question #30). Still needed for the
  storefront: which specifications are filters per category, and what comparison shows.

## Shop (build spec, 20/12/2026)

- **#16 Product and page photos.** None of the images the build spec names are in the
  project; the pages show placeholders. List and sizes in
  [MISSING_ASSETS.md](MISSING_ASSETS.md).
- **#17 Spec or Stitch for the shop.** The owner chose the build spec (the reference
  site) for home, listing and product pages, over the Stitch storefront pairs. Do the
  other Stitch shop screens (basket page, checkout, bulk order) still apply, or will the
  spec's drawer-and-dialog approach replace them too?
- **#18 Demo catalogue.** The shop runs on the spec's nine demo products and fictional
  brands (Field & Wire, Asterby, Clearstead, Merewell) in mock mode. Map the live
  catalogue next (`docs/api-integration.md`, "Catalogue mapping")?
- **#19 Sign in.** The spec's preview sign-in (a name kept in the browser) isn't built:
  the dialog says online accounts aren't open. Build the real cookie sign-in next, with
  the Stitch sign-in screens?
- **#20 Footer content.** The spec's footer has only the logo, five links and the base
  line. Address, opening hours, social links and policy links will be wanted before
  launch: is there a footer design?

## Customer account (21/12/2026)

- **#21 Sign out and session actions.** "Sign Out" (071), "Sign Out" on a session and
  "Sign Out All Other Sessions" (076), change email (073), change password (074), MFA
  (075) and closure (077) only change the page in mock mode. They need the storefront
  session endpoints (logout, sessions, reauthentication), called through
  `src/lib/api/http.js`.
- **#22 Postcode lookup.** The address form's "Find Address" (062/063) needs a lookup
  API (supplier and endpoint) before it can work; until then it says it isn't available.
- **#23 Active purchasing context.** Screen 100 implies a stored active context
  (personal or business) that the basket and prices follow. Today the personal and trade
  portals are separate routes. Should the backend keep the active context on the session?
- **#24 Account screens with no route.** Recommendations and the saved basket collection
  designs have no route yet. Build them, or drop them?
