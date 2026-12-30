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
account closure requests, and a newsletter sign-up.

**Catalogue mapping (this app).** The catalogue API is live, but the shop pages run on
`catalogueService`, which has only a mock today: the build spec's nine demo products
(`src/lib/mock/catalogue.js`). Its product shape (variants with SKU, label, price pair
and unit label; brand, spec rows, related ids) is documented in
`src/lib/services/catalogue.js`. Writing `live` means mapping `/catalogue/products`,
`/categories` and `/brands` to that shape, with prices from `/pricing`. Until then live
mode shows "Our online range is on its way" instead of products.
`pricingService.quote` (basket and line totals) is likewise a mock of
`POST /pricing/calculate`.

Screens for these run on mock data in mock mode and show "not available yet" in live
mode (`defineService` without a `live` implementation).

## Backend requests

Things the storefront will need that the backend doesn't offer. Record them here, then
raise them with the backend; never change BBEW-Backend from this repo.

| # | Need | For |
| - | ---- | --- |
| 1 | ~~An endpoint to capture an email address for launch updates~~ | **No longer needed:** the coming soon page was removed (20/12/2026) |
| 2 | Basket API (server-side basket per account and guest) | Basket, Quick Order, Bulk Order, checkout |
| 3 | CMS content API (pages, help articles, FAQ, blog, homepage banners) | Screens 001–013, storefront home |
| 4 | An endpoint to receive contact enquiries (first and last name, optional business name, phone, email, request type, message) and notify the team | The contact form was removed (20/12/2026). Still wanted if a contact page returns (Stitch screens 002 and 003), and to take over the enquiries already saved (see below) |

## Interim enquiry store (until backend request #4)

The owner asked for real enquiries to be kept, and downloadable, before the backend
builds them. The contact form that sent them was removed on 20/12/2026; the store and
`/customer-enquiry` stay so the enquiries already received can still be read and
downloaded. How it works:

- The form posted to this site's own `POST /api/enquiries`
  (`src/app/api/enquiries/route.js`, through `src/lib/api/local.js`). It checks the
  enquiry with the same rules as the form (`src/lib/enquiry.js`), allows 5 enquiries per
  visitor address in 10 minutes, accepts JSON from this site's own pages only, and
  answers in the backend's envelope.
- Enquiries are kept in one JSON file on the server (`src/lib/server/enquiryStore.js`;
  `ENQUIRY_STORE_FILE`, default `.data/enquiries.json`, ignored by git).
- `/customer-enquiry` lists them, newest first, and `/customer-enquiry/download` gives
  them as an Excel file (`src/lib/server/xlsx.js`). Both ask for a username and password
  (HTTP Basic: `ENQUIRY_ADMIN_USER`, `ENQUIRY_ADMIN_PASSWORD`), in `src/proxy.js` and
  again in the page and the route. Without both variables they answer 404.
  `/customer-enquery` redirects there.

When the saved enquiries have been moved to the backend (the Excel file or the JSON has
every field), delete `src/app/api/enquiries/`, `src/app/customer-enquiry/`,
`src/features/customer-enquiries/`, `src/lib/server/enquiryStore.js`,
`src/lib/server/adminAuth.js`, `src/lib/server/xlsx.js`, `src/lib/enquiry.js`,
`src/lib/api/local.js`, `src/proxy.js`, the redirect in `next.config.mjs` and the
`ENQUIRY_*` variables. (`src/lib/server/catalogue.js` stays: it is the shop's.)

## Mock vs live

`NEXT_PUBLIC_API_MODE=mock` switches every service to its mock implementation (ADR 0006).
Unset means `live`. Mock data must be deterministic (fixed dates, seeded values) because
pages prerender.
