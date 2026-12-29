# API integration

What BBEW-Backend offers the storefront today (19 Dec 2026), and how this app uses it.
The backend's own reference is in `BBEW-Backend/docs/api/` and at
`http://localhost:4000/api/docs/` (Swagger) when it runs locally.

## Connection

- Base URL: `NEXT_PUBLIC_API_BASE_URL` (default `http://localhost:4000/api/v1`).
- The backend allows `http://localhost:3000` in `CORS_ALLOWED_ORIGINS` and uses
  `STOREFRONT_URL=http://localhost:3000` for links in emails (verify email, reset
  password). Keep the dev server on port 3000.
- Responses use the envelope `{ success, data, meta }`. Errors are
  `{ success: false, error: { code, message, details } }`; `apiRequest` unwraps both.

## Available now

| Area | Endpoints (under `/api/v1`) | Notes |
| ---- | --------------------------- | ----- |
| Auth | `POST /auth/storefront/register`, `/login`, `/refresh`, `/logout`, `/logout-all`, `/password`; `GET /auth/storefront/session`; `POST /auth/email-verification/confirm`, `/resend`; `POST /auth/password-reset/request`, `/confirm` | Cookie + CSRF flow. Email links point to `{STOREFRONT_URL}/verify-email` and the reset page |
| Accounts | `GET /accounts`, `GET /accounts/:id`, addresses CRUD under `/accounts/:id/addresses` | A user can be a member of several accounts (`myRole`) |
| Trade applications | `/accounts/:accountId/trade-applications` (apply, correct, resubmit, withdraw, documents) | Retail accounts apply for Trade |
| Catalogue | `GET /catalogue/categories`, `/categories/:slug`, `/brands`, `/brands/:slug`, `/products`, `/products/:slug`, `/search/suggestions`, `/recently-viewed` | No sign-in needed. Signed-in customers get their own view; several-account users pass `?accountId=` |
| Media | `GET /media/catalogue/...` | Public product images, documents and brand logos. Use `mediaUrl()` |
| Pricing | `GET /pricing/prices?productId=…`, `POST /pricing/calculate` | Shopper prices and basket-style totals with coupons. Money is a decimal string |
| Inventory | `GET /inventory/availability` | Shoppers see a status only: in stock, low stock, out of stock |

Product visibility for shoppers (from `docs/api/catalogue.md`): `PUBLIC` products can be
seen and bought by anyone; `TRADE_ONLY` products are visible to all but only approved
Trade accounts can buy them; `TRADE_HIDDEN` products are visible to Trade accounts only;
`RESTRICTED` products only to accounts in the product's range. Pages a shopper may not
see answer 404.

## Not built yet (mock mode)

Basket, checkout, payments, orders and tracking, guest order lookup, quotations, saved
baskets and quick-order lists, invoices and credit notes, returns and refunds, support
tickets, notifications, content (about, help, FAQ, policies, blog), contact form,
recommendations, customer MFA, active-sessions list, email change, profile editing,
account closure requests, and a coming soon / newsletter sign-up.

Screens for these run on mock data in mock mode and show "not available yet" in live
mode (`defineService` without a `live` implementation).

## Backend requests

Things the storefront will need that the backend doesn't offer. Record them here, then
raise them with the backend; never change BBEW-Backend from this repo.

| # | Need | For |
| - | ---- | --- |
| 1 | An endpoint to capture an email address for launch updates, with consent recorded | Coming soon page "Get Launch Updates" form (`launchService.subscribe`). **Until then** sign-ups go to the interim enquiry store (see below) |
| 2 | Basket API (server-side basket per account and guest) | Basket, Quick Order, Bulk Order, checkout |
| 3 | CMS content API (pages, help articles, FAQ, blog, homepage banners) | Screens 001–013, storefront home |
| 4 | An endpoint to receive contact enquiries (request type, optional name, email and phone as separate fields with at least one given, message) and notify the team | Contact page form (`contactService.sendEnquiry`). **Until then** enquiries go to an interim store on this site (see below) |

## Interim enquiry store (until backend request #4)

The owner asked for real enquiries to be kept, and downloadable, before the backend
builds them. So, in both modes:

- `contactService.sendEnquiry` posts to this site's own `POST /api/enquiries`
  (`src/app/api/enquiries/route.js`, through `src/lib/api/local.js`). It checks the
  enquiry with the same rules as the form (`src/lib/enquiry.js`), allows 5 enquiries per
  visitor address in 10 minutes, accepts JSON from this site's own pages only, and
  answers in the backend's envelope.
- `launchService.subscribe` posts there too, with the request type `Launch updates` and a
  message recording the consent. Move these to backend request #1 when it ships.
- `src/lib/server/enquiryStore.js` keeps enquiries in an Upstash Redis hash
  (`bbew:enquiries`) when `STORAGE_KV_REST_API_URL` and `STORAGE_KV_REST_API_TOKEN` are
  set, as serverless hosts need. Otherwise it uses one JSON file on the server
  (`ENQUIRY_STORE_FILE`, default `.data/enquiries.json`, ignored by git).
- `/customer-enquiry` lists them, newest first, and `/customer-enquiry/download` gives
  them as an Excel file (`src/lib/server/xlsx.js`). Both ask for a username and password
  (HTTP Basic: `ENQUIRY_ADMIN_USER`, `ENQUIRY_ADMIN_PASSWORD`), in `src/proxy.js` and
  again in the page and the route. Without both variables they answer 404.
  `/customer-enquery` redirects there.

When request #4 ships: give `contactService` a `live` implementation with
`apiRequest`, import any saved enquiries into the backend (the Excel file or the JSON
has every field), then delete `src/app/api/enquiries/`, `src/app/customer-enquiry/`,
`src/features/customer-enquiries/`, `src/lib/server/`, `src/lib/api/local.js`,
`src/proxy.js`, the redirect in `next.config.mjs` and the `ENQUIRY_*` variables.

## Mock vs live

`NEXT_PUBLIC_API_MODE=mock` switches every service to its mock implementation (ADR 0006).
Unset means `live`. Mock data must be deterministic (fixed dates, seeded values) because
pages prerender.
