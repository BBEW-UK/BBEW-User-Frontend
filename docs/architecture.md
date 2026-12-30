# Architecture

## Stack

| Concern         | Choice                                                                  |
| --------------- | ----------------------------------------------------------------------- |
| Framework       | Next.js 16.5 App Router, `cacheComponents` + `partialPrefetching` on    |
| Language        | JavaScript (ES modules, JSX). No TypeScript (ADR 0001)                  |
| Styling         | Tailwind CSS v4 via `@tailwindcss/turbopack`; tokens in `globals.css`   |
| Animation       | `motion` (`motion/react`)                                               |
| Icons           | Lucide line icons, 1.75 stroke, generated as components (ADR 0008)      |
| Fonts           | Archivo and Fraunces through `next/font/google` (self-hosted at build)  |
| Package manager | pnpm 9, Node 24 (same as the backend and the admin)                     |

Versions match BBEW-Admin-Frontend, so the two apps share knowledge and are upgraded
together.

## Folder rules

- `src/app/**/page.js` files are thin: export `metadata` (or `generateMetadata`) and
  render a view. No logic beyond fetching public data for that view.
- `src/features/<screen>/` holds the view(s) for one screen. Feature code may use
  `components/`, `lib/` and its own files, never another feature's files.
- `src/components/ui/` is the design system: generic components that know nothing about
  BBEW data. `src/components/layout/` is the site chrome (header, footer, account shell).
  `src/components/icons/` is the only place icons are imported from.
- `src/lib/services/<module>.js` is the only place a screen gets business data from. One
  service per backend module, built with `defineService` (mock or live).
- `src/lib/api/` is the only code that calls `fetch`.

Folders appear when their first file is needed; the setup only creates what exists today.

## Rendering model (ADR 0005)

The storefront has two kinds of page.

**Public pages** (home, catalogue, product, brand, content). These must be fast and
indexable, so they render on the server from the backend's **anonymous** catalogue view
and are cached with `'use cache'` and `cacheLife` / `cacheTag`. Read
`node_modules/next/dist/docs/` (`use-cache`, `cacheComponents`) before building one.

- The API answers signed-in customers with their own view: Trade-only and restricted
  products, account prices. The session cookies belong to the API host, so the server
  can't see them and must never forward them. Personal parts (prices, stock for the
  account, Trade-only items, "add to basket" state) therefore load **in the browser**
  after the session check, on top of the server-rendered page.
- A product page the anonymous view can't see answers 404 on the server. For a
  signed-in customer with access, the page retries in the browser before showing "not
  found". The exact pattern is decided when the product page is built.

**Signed-in pages** (account, Trade area, basket, checkout). These are like the admin:
a static shell prerenders, and data loads in the browser through `useResource` and the
services once the customer session is known. Pages for one record use a query parameter
(`/account/orders/view?id=`) so the shell stays prerenderable.

### Cache Components rules

1. **Layouts always render `{children}`.** A layout that withholds children or suspends
   above them breaks instant-navigation validation.
2. **Activity.** Navigating away hides the previous route instead of unmounting it.
   Transient UI (menus, dialogs, drawers) must close in a `useLayoutEffect` cleanup.
   Anything that must survive navigation (basket count, toasts) lives in root providers.
3. **Deterministic render.** No `Date.now()`, `new Date()`, `Math.random()`,
   `crypto.randomUUID()` or `window` during render of anything that prerenders. Use them
   in effects or event handlers. Mock data uses fixed dates and seeded values.
4. **Runtime data inside Suspense.** Anything that reads cookies, headers, search params
   or uncached data must sit inside a `<Suspense>` boundary, or the route stops
   prerendering. Components that call `usePathname()` in the shell are kept inside
   Suspense or out of record routes, so slug routes keep working.

## Authentication

Storefront realm, browser cookie flow (BBEW-Backend ADR 0002, `docs/api/auth.md`):

- The session lives in HTTP-only cookies on the API host. JavaScript never sees or
  stores tokens. The CSRF token is held in module memory in `src/lib/api/http.js` and
  sent as `X-CSRF-Token` on unsafe methods.
- `http.js` refreshes once on `401 UNAUTHENTICATED` and recovers the CSRF token on
  `403 CSRF_TOKEN_INVALID`, through handlers that the customer `AuthProvider` registers.
  The `AuthProvider` (session state, sign-in, sign-out, the account being acted for) is
  built with the first sign-in screen, following the admin's pattern.
- Customers can belong to several accounts (personal and business). Calls that act for
  one pass `?accountId=` (screen 100, the context switcher).
- Frontend guards are UX only. The API enforces access on every request.

## Theme

Light / dark / System per device, applied before first paint by an inline script, kept
in `localStorage`, never a cookie (that would make every page dynamic). See
[design-system.md](design-system.md#themes) and ADR 0003.

## Data flow

```
Public page (server) ──'use cache'──▶ service ──▶ public fetch (anonymous) ──▶ BBEW API
Client view ──useResource──▶ service (lib/services/*) ──▶ apiRequest (lib/api/http.js) ──▶ BBEW API
                                   │
                                   └── mock implementation (lib/mock/*) when NEXT_PUBLIC_API_MODE=mock
```

- `useResource(fetcher, deps)` returns `{ data, error, loading, reload, setData }`.
  `deps` must be primitives.
- Money is a decimal string from the API. Format it with `formatMoney`; never add,
  multiply or round it in the frontend. Basket and checkout totals come from
  `POST /pricing/calculate` and, later, the order APIs.
- The server-side public fetch helper is added with the first public data page.
- **Interim exception:** the old contact form's enquiries are still kept by this app
  (`src/lib/server/enquiryStore.js`, `src/app/api/enquiries/`, `/customer-enquiry`). The
  form was removed on 20/12/2026; that code is server only and goes when the saved
  enquiries have been moved to the backend (`docs/api-integration.md`, "Interim enquiry
  store").

## Shop pages and state

- Routes live in the `src/app/(shop)/` group. Its layout reads the catalogue once
  (`getShopCatalogue` in `src/lib/server/catalogue.js`, `'use cache'`) and renders
  `ShopChrome`: header, footer, the dialogs (basket, quick order, compare, trade account,
  sign in, menu) and the toast, around `{children}`. Pages place the category rail
  themselves, first in `main`.
- `ShopProvider` (`src/lib/shop/`) holds the basket, job name and compare list in
  `localStorage` (`bb.basket`, `bb.job`, `bb.compare`) through `useSyncExternalStore`,
  so the server and the first render see an empty basket and nothing visible depends on
  hydration. Only shopping state is stored; never tokens or session data.
- **Incl. / Excl. VAT** lives on `<html data-tax>`, set before first paint by an inline
  script (`src/lib/shop/tax.js`), like the theme. Prices render both figures and CSS
  shows one, so Server Components can render prices.
- Totals (line, basket, quick order, the product page's running total) come from
  `pricingService.quote`, a mock of `POST /pricing/calculate`.
- The listing reads its filters from the URL inside `<Suspense>` and changes them with
  `history.replaceState`, so the page prerenders and filtering makes no server request.
- Dialogs (`src/components/ui/Dialog.js`) are motion panels portalled to `<body>`, as in
  the admin: bottom sheets on phones, centred panels or right drawers from `sm`. They
  trap focus, close on Esc and backdrop click, give focus back, lock page scroll and
  close themselves when Activity hides their route.
- Toasts are a stack in `ShopProvider` (`flash(text, { undo, tone })`), drawn by
  `src/components/layout/Toast.js` above dialogs. Undo reverses only that change (an add
  takes back what it added; a removed line goes back in its place).
- Interaction patterns shared with the admin UI kit are listed in
  [design-system.md](design-system.md#interaction-patterns); `/ui-kit` shows them all.

## Errors

- All API failures are `ApiError { code, message, status, details }`.
- `errorMessage(error)` turns backend codes into customer copy; `fieldErrors(error)`
  maps `VALIDATION_ERROR` details to form fields.
- `ApiNotAvailableError` (live mode, module not built) renders as an explanatory state.

## SEO

- `metadataBase` comes from `NEXT_PUBLIC_SITE_URL`. Each public page sets its title,
  description, canonical URL and Open Graph data.
- `sitemap.js` and `robots.js` are added with the live catalogue. In mock mode the shop
  pages are `noindex` (demo products); indexing before launch is open question #3.
