# 0006: Mock mode for modules the backend hasn't built

- **Status:** Accepted; the "no fake session" rule below is proposed (open question #8)
- **Date:** 2026-12-19

## Context

Most of the customer screens (basket, orders, quotations, invoices, returns, support,
content) depend on backend modules that don't exist yet. The admin solved the same
problem with a build-time flag.

## Decision

- `NEXT_PUBLIC_API_MODE=mock|live`, read in `src/lib/config.js`. Unset means `live`, so
  a forgotten variable never ships mock data.
- Each backend module gets one service in `src/lib/services/`, built with
  `defineService({ module, phase, mock, live })`. Without a `live` implementation, live
  mode throws `ApiNotAvailableError`, which screens show as "not available yet".
- Mock data matches the real API's shapes (or the backend's documented plans) and is
  deterministic: fixed dates and seeded values, because pages prerender.
- Unlike the admin, storefront mock mode never fakes the customer session: sign-in
  always uses the real storefront realm, so sign-in and account screens can be tested
  against the backend from the start. This may be revisited if sign-in-only screens need
  demos without a backend.

## Consequences

- Screens can be built and reviewed before their APIs exist, then switched to live by
  adding a `live` implementation, without touching the screen.
- Mock and live shapes must be kept in step as backend modules ship.
