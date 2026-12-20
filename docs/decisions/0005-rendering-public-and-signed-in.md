# 0005: Server-rendered public pages, browser-loaded customer data

- **Status:** Accepted for the setup; the public-page fetching pattern is confirmed when
  the first catalogue page is built
- **Date:** 2026-12-19

## Context

Unlike the admin, the storefront needs search engines and fast first loads, so public
pages should render on the server. But the customer session lives in HTTP-only cookies
on the **API host**: this app's server never sees them, and the backend forbids
forwarding browser cookies. The catalogue API answers signed-in customers with a
personal view (Trade-only and restricted products, account prices).

## Decision

- **Public pages** (home, catalogue, product, brand, content) render on the server from
  the API's anonymous view and are cached with `'use cache'`, `cacheLife` and
  `cacheTag`. Slug routes (`/products/[slug]`) are used for SEO.
- **Personal data** (prices for the account, Trade-only items, stock for the account,
  basket state) loads in the browser after the session check, layered on the
  server-rendered page.
- **Signed-in pages** (account, Trade area, basket, checkout) follow the admin model: a
  static shell prerenders, and data loads in the browser through the services. Record
  pages use a query parameter (`/account/orders/view?id=`).
- No server code calls authenticated endpoints. If that is ever needed, it uses the
  backend's bearer flow, never forwarded cookies.

## Consequences

- Prices may appear after the page (anonymous first, then the account's). Designs show
  the signed-in state, so loading states for prices must be agreed (open question #7).
- Trade-hidden and restricted product pages 404 on the server; they need a browser retry
  for signed-in customers with access.
- Cache Components rules apply (see `docs/architecture.md`): layouts always render
  children, runtime data sits inside Suspense, and render stays deterministic.
