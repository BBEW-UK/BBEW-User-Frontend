# Open questions

Decisions still needed from the project owner. Numbers are referenced from other docs;
don't renumber. When one is answered, record the answer (and an ADR if it is
architectural) and mark it **Answered**.

## Before the coming soon page

- **#1 Coming soon page design.** **Update (23/12/2026):** the coming soon and contact
  pages are now built from [bbew-coming-soon.html](bbew-coming-soon.html) and
  [bbew-contact.html](bbew-contact.html), in the style guide's type, keeping the draft's
  B marks and swooshes. Instagram and Facebook stay (owner, 23/12/2026), under the
  sign-up in the design's unused `.social-row` style. Earlier notes:
  **Answered in part:** the design is
  [Coming_Soon_Draft_1.pdf](Coming_Soon_Draft_1.pdf) (page 2), built at `/`. It collects
  emails (#4), shows a phone number, a Contact us button and Instagram, Facebook and
  WhatsApp icons, and has no launch date. Still needed:
  - **Answered (19/12/2026):** phone 0121 472 1095, Instagram, Facebook and the Google
    map, all in `src/lib/site.js`; Contact us goes to `/contact` (page 3). Still missing:
    a **WhatsApp** number or link, so that icon renders without a link;
  - a phone layout. The draft is one 1440 × 810 frame; below 1280px the page stacks the
    two panels (yellow, then warm) without other changes;
  - whether the draft's Calibri headline should become the style guide's Fraunces Bold
    (see the departures table in `docs/design-system.md`);
  - page 3 ("Place an order or make an enquiry") is built at `/contact`. Its request
    types besides "Order request" (Product enquiry, Trade account, Other) were agreed
    with the owner. Page 1 (the logo on yellow) is not built: is it a splash screen?
- **#3 Indexing before launch.** Should search engines index the coming soon page, and
  what is the production domain (`NEXT_PUBLIC_SITE_URL`)? The placeholder `/` is
  `noindex` until this is decided.
- **#4 Launch sign-up.** The coming soon page collects emails, so the backend needs an
  endpoint that stores the address with consent (UK GDPR / PECR). None exists
  (`docs/api-integration.md` backend request #1). Until then sign-ups are
  kept in the interim enquiry store with the request type `Launch updates`. The new design has a consent box and a short
  privacy note (reworded for a real sign-up, `src/features/coming-soon/content.js`):
  the approved wording and the full privacy notice are still needed.
- **#5 Brand assets.** The style guide shows the BBEW logo, but no logo file is in the
  repo. An SVG logo (light and dark), a favicon / app icon, and a default social sharing
  image are needed. The coming soon page uses the logo and the supplier logos (Aico,
  Saxby Lighting, Milwaukee) as low-resolution PNGs cut from the draft PDF
  (`public/images/`); they look soft on high-density screens. Shelly and WAGO are SVGs
  from their websites, recoloured black. SVG or 2× files for the first three, and
  confirmation that the suppliers' logos may be shown, are needed.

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
  should consent be stored only in the browser or also on the backend? The contact page
  embeds Google Maps, which sends visitors' IP addresses to Google and may set Google
  cookies as soon as it loads. Should the map wait for consent?
- **#17 Google Maps API key and pin.** The marker and address box need a Maps JavaScript
  API key (`NEXT_PUBLIC_GOOGLE_MAPS_KEY`), from a Google Cloud project with billing on and
  the key restricted to the site's addresses. Until then the page shows Google's keyless
  embed, which Google does not document or guarantee. The pin is the shop's own Google
  listing: confirm it marks the trade-counter entrance.
- **#14 Form control outlines.** The designs' input outlines are below the 3:1 contrast WCAG
  asks for (see `docs/known-issues.md`). Keep the design, or darken them?

## Architecture

- **#7 Prices for signed-in customers.** Public pages render anonymous prices on the
  server; account prices replace them in the browser (ADR 0005). Show anonymous prices
  first, or a price placeholder until the account price arrives?
- **#8 Mock mode and sign-in.** Proposed: mock mode never fakes the customer session
  (sign-in always uses the real backend). The admin, by contrast, has a fake mock
  sign-in. Keep the proposal, or add a mock customer session for demos?
- **#15 Interim enquiry store.** Contact enquiries are saved on this site's server
  until the backend can take them (`docs/api-integration.md`). Three things to settle:
  1. **Hosting.** The live site runs on a serverless host, which can't save files, so
     enquiries go to an Upstash Redis database there. Which region should hold it
     (customers' personal details; UK or EU proposed)?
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
