# Screens

Every design in [designs/](designs/), grouped by area, with its planned route and what
the backend offers for it today. Routes are **proposed** until the screen is built.
Backend status as of 19 Dec 2026 (see [api-integration.md](api-integration.md)):
**Live** = the API exists, **Partial** = some of it exists, **Mock** = no API yet, so
the screen runs on mock data.

**Two kinds of design file:**

- `bbew_*` flows come as a **pair**, one at 390px and one at 1440px. Build both exactly.
- `screen_001` to `screen_100` and the grid/list views are **single, mostly desktop**
  designs with few responsive classes. Their phone layouts are not designed yet (see
  [open-questions.md](open-questions.md) #2).

## Built from the owner's build spec (first)

[BBEW_build_spec_for_Claude_Code.md](BBEW_build_spec_for_Claude_Code.md) describes the
owner's reference site; it replaces the Stitch storefront, explore and product pairs for
these screens (design-system.md, Sources). The coming soon and contact pages
(Coming_Soon_Draft_1.pdf) were removed on 20/12/2026.

| Spec section | Route | Backend |
| ------------ | ----- | ------- |
| 3 Header, rail, mega menu, footer, toast | every shop page (**built**: `src/components/layout`) | Mock catalogue |
| 10A Small screens (second build spec, used as the idea) | every shop page below `lg`: two-row header, bottom bar, Menu tiles (**built**: `BottomNav`, `SiteHeader`, `MenuDialog`) | — |
| UI kit (no design; mirrors the admin's) | `/ui-kit`, not indexed (**built**: `src/features/ui-kit`) | None |
| 4 Home | `/` (**built**: `src/features/home`) | Mock catalogue |
| 5 Product listing | `/products?cat=&offer=&brand=&q=&sort=&view=` (**built**: `src/features/products`) | Mock catalogue |
| 6 Product page | `/products/[id]` (**built**: `src/features/product`) | Mock catalogue; totals from the mock pricing service |
| 7 Basket, quick order, compare, trade account, sign in, menu | dialogs on every shop page (**built**: `src/components/layout/dialogs`) | Basket on the device (request #2); sign in not built |
| No design (internal, temporary) | `/customer-enquiry`, password protected (**built**: `src/features/customer-enquiries`) | Reads the interim store; Excel download |

## Shop (paired designs)

| Design | Route | Backend |
| ------ | ----- | ------- |
| `bbew_storefront_{mobile_390px,desktop_1440px}` | Replaced by the build spec's home (`/`) | Partial (catalogue live; CMS banners and offers not built) |
| `bbew_explore_products_*` | Replaced by the build spec's `/products` | Live (catalogue browse, filters, suggestions) |
| `bbew_product_details_*` | Replaced by the build spec's `/products/[id]` | Live (catalogue, pricing, availability) |
| `bbew_product_comparison_*` | `/compare` | Live data; the comparison list is kept in the browser |
| `bbew_quick_order_*` | Quick Order modal and `/quick-order` | Partial (SKU lookup via catalogue; basket not built) |
| `bbew_bulk_order_*` | `/bulk-order` | Mock (basket not built) |
| `bbew_shopping_basket_*` | `/basket` | Partial (`POST /pricing/calculate` prices lines; no basket API) |
| `bbew_checkout_account_selection_*` | `/checkout` | Partial (accounts live; checkout not built) |
| `bbew_checkout_payment_confirmation_*` | `/checkout/confirmation` | Mock (orders and payments not built) |

## Sign-in and Trade onboarding (paired designs)

| Design | Route | Backend |
| ------ | ----- | ------- |
| `bbew_customer_authentication_mobile_390px`, `bbew_customer_authentication_account_hub_desktop_1440px` | `/sign-in`, `/register`, `/forgot-password`, `/reset-password`, `/verify-email` | Live (storefront realm) |
| `bbew_trade_onboarding_mobile_390px`, `bbew_trade_sign_in_6_step_onboarding_desktop_1440px` | `/trade/apply` | Live (Trade applications, document upload) |

## Product collections (grid and list views)

| Design | Used in | Backend |
| ------ | ------- | ------- |
| `customer_product_recommendations_{grid,list}_view` | Account dashboard | Mock (no recommendations API) |
| `trade_product_recommendations_{grid,list}_view` | Trade dashboard | Mock |
| `related_product_collection_{grid,list}_view` | Product page | Live (product links) |
| `reorder_products_{grid,list}_view` | Reorder | Mock (orders not built) |
| `saved_basket_products_{grid,list}_view` | Saved basket | Mock |

## Information and content (001–017)

| Screens | Route | Backend |
| ------- | ----- | ------- |
| 001 About us | `/about` | Mock (no CMS API) |
| 002 Contact us, 003 Contact confirmation | `/contact` | Mock (no contact API) |
| 004 Help centre, 005 FAQ listing, 006 Help article | `/help`, `/help/faq`, `/help/[slug]` | Mock |
| 007 Delivery information, 008 Returns policy, 009 Terms, 010 Privacy | `/delivery`, `/returns-policy`, `/terms`, `/privacy` | Mock |
| 011 Cookie preferences | `/cookies` | Browser only (consent storage to decide) |
| 012 Blogs and news, 013 Blog article | `/blog`, `/blog/[slug]` | Mock |
| 014 Brand directory, 015 Brand detail | `/brands`, `/brands/[slug]` | Live |
| 016 Featured collection, 017 Offers collection | `/collections/[slug]`, `/offers` | Partial (catalogue tags; promotions are admin-only) |

## Guest orders (018–020)

| Screens | Route | Backend |
| ------- | ----- | ------- |
| 018 Order lookup, 019 Tracking result, 020 Verification error | `/order-lookup` | Mock (orders not built) |

## Customer account (021–077)

| Screens | Route | Backend |
| ------- | ----- | ------- |
| 021 Dashboard, 022 New customer empty dashboard | `/account` | Partial |
| 023–029 Orders by status, 030 Order details, 031 Tracking | `/account/orders`, `/account/orders/view?id=` | Mock |
| 032 Reorder selection, 033 Reorder confirmation | `/account/reorder` | Mock |
| 034–042 Quotations (list, request, draft, status, details, PDF, revision, response, expired) | `/account/quotations…` | Mock |
| 043–049 Saved baskets (list, details, rename, duplicate, delete, restore, merge or replace) | `/account/saved-baskets…` | Mock |
| 050 Saved quick orders | `/account/quick-orders` | Mock |
| 051–052 Invoices, 053–054 Credit notes | `/account/invoices` (Credit Notes tab), `/account/invoices/view?id=` | Mock |
| 055–060 Returns and refunds | `/account/returns…` | Mock |
| 061–064 Address book (list, add, edit, delete) | `/account/addresses` | Live |
| 065–068 Support tickets, conversation, attachments | `/account/support…` | Mock |
| 069 Notifications, 070 Notification preferences | `/account/notifications`, `/account/notifications/preferences` | Mock |
| 071–072 Profile, 073 Change email, 074 Change password, 075 MFA, 076 Active sessions, 077 Privacy and closure | `/account/profile`, `/account/profile/edit`, `/account/profile/email`, `/account/security/password`, `/account/security/mfa`, `/account/security/sessions`, `/account/security/privacy` | Partial (password change and sign-out-everywhere live) |

## Trade account (078–100)

| Screens | Route | Backend |
| ------- | ----- | ------- |
| 078 Pending, 079 Correction and document upload, 080 Rejected | `/trade/application` | Live |
| 081 Approved trade dashboard, 082 Purchasing analytics | `/trade` | Mock |
| 083 Trade orders, 084 Order details, 085 Reorder preview | `/trade/orders…` | Mock |
| 086 My trade pricing, 087 Eligible discounts, 088 Quantity tiers | `/trade/pricing` | Partial (shopper prices live) |
| 089–090 Trade quotations | `/trade/quotations…` | Mock |
| 091 Saved purchasing lists | `/trade/lists` | Mock |
| 092 Invoice and credit note centre | `/trade/invoices` | Mock |
| 093 Company profile, 094 Edit company, 095 Verification status | `/trade/company` | Partial (account details live) |
| 096–097 Business address book and editor | `/trade/addresses` | Live |
| 098 PO and project references | Checkout and orders | Mock |
| 099 Restricted account | Account guard state | Live (account status) |
| 100 Switch personal or business context | `/account/context` (`?current=business` from the trade portal) | Live (several accounts per user, `?accountId=`) |

Route shapes follow ADR 0005: public catalogue and content pages use slugs
(`/products/[slug]`) for SEO; signed-in record pages use a query parameter
(`/account/orders/view?id=`), as in the admin.
