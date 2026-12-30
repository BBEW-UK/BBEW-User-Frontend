# Product data on the storefront

Source: [`BBEW_Product_Headings_Specs_Reviewed_Dictionaries_Attributes.xlsx`](BBEW_Product_Headings_Specs_Reviewed_Dictionaries_Attributes.xlsx)
(the client's product import template and its review, received 20 Dec 2026). The full
explanation of the workbook is in `BBEW-Admin-Frontend/docs/product-data-dictionary.md`;
the backend's gap list is in `BBEW-Backend/docs/product-data-dictionary.md`.

This file covers only what the workbook means for the customer-facing pages: product
cards, product pages, filters, comparison and search. The workbook is planning material:
none of its proposed fields exist in the API until the backend adds them, so treat
anything marked "planned" as a future shape, not something to build against yet.

## What the storefront gets today (catalogue API)

| Product data | Where it comes from | Storefront use |
| ------------ | ------------------- | -------------- |
| Name, SKU, MPN, brand, short and long description | Product | Cards, product page, search |
| Category path (3 levels) | Category tree | Breadcrumb, category pages |
| Specifications (`code`, name, unit, value) | Specifications assigned to the product's category | Product page spec table, comparison |
| Filters | Specifications marked *filterable* on the category: options (any of), numbers (range), yes/no | `GET /products?category=…&filter=code:value` and `facets` |
| Images (alt text, order), documents (datasheet, manual, certificate) | Product media | Gallery, downloads |
| Related products (accessory, alternative, related, sub-product) | Product relations | "Related products" collections |
| Selling unit, min / increment / max quantity | Product | Quantity steppers, "sold per metre" labels |
| Visibility (public, trade only, trade hidden, restricted) | Product | Who sees and who can buy (`canPurchase`, `purchaseBlockedReason`) |
| Prices, quantity breaks, promotions | Pricing API | Price display (ex/inc VAT), "buy 5+ for…" |
| Stock status | Inventory API | In stock, low stock, out of stock |

## Rules from the workbook that apply to the storefront now

- **Never show cost.** `cost_price_ex_vat` and `landed_cost_ex_vat` are internal
  (STD-024). The storefront API never returns them; don't add them to page source,
  structured data, feeds or exports.
- **Units stay with values.** Show a specification as value + unit from its definition
  (`2.5 mm²`, `230 V`, `IP65`). Don't parse units out of text (STD-007).
- **Specifications are per category.** A product shows only the specifications its
  category uses; an empty one is not an error and isn't shown as "—" in the spec table
  (STD-006).
- **Prices are ex VAT in the data.** Display inc and ex VAT from the API's values; never
  work out VAT in the browser (STD-012).
- **Facts versus marketing.** Technical and safety claims come from the specifications and
  documents, not from description text (STD-027). A "fire rated" or "UKCA" badge should
  come from a specification or a certificate document, never from a guess on the name.
- **Measured values have conditions.** Airflow, noise, lumens, runtime and accuracy depend
  on how they were measured (STD-030). If a note or test condition is supplied, show it
  next to the value; don't present such values as like-for-like comparisons without it.

## Blank specifications are never shown (admin ADR 0012)

Specifications are fields the admin adds, renames and deletes, per category. A product
with no value for one has **no row for it at all** on the storefront: no "N/A", no "—",
no empty filter option. Only staff see N/A. Build product specification tables and
filters from the values the API returns, never from the category's full list of fields,
and expect the list of fields to change without a storefront release.

## Planned (needs backend work first)

Each item is a recommendation in the workbook; the backend decision decides its shape.

| Workbook item | Storefront impact when it lands |
| ------------- | ------------------------------- |
| **Unknown / Not applicable** values (STD-017; value set `YesNoUnknown`) | Show "Not stated by manufacturer" for unknown; hide not-applicable rows. Filters must not treat unknown as "No". |
| **Variants** (parent/child SKUs, variant-defining attributes, STD-028) | A product page with selectors (colour, length, pack size) that switch SKU, price and stock. Only variant-defining attributes become selectors; filterable is a separate flag. |
| **Customer-visible flag** per specification | Hide internal specifications from the spec table and comparison. |
| **Several values per specification** (protocols, compatibility, applications) | Spec rows with lists; filters matching any of them. |
| **GTIN / barcode** | Product page detail and structured data (`gtin13` in JSON-LD). |
| **Product vs packaged dimensions and weight** (STD-009) | Show product dimensions on the page; packaged ones only for delivery information. |
| **Packaging levels** (each, pack, case, pallet) | "Also available by the box of 100" and pack-quantity labels. |
| **Feature bullets, applications, safety warnings, what's in the box** (Recommended Additions) | Product page sections from the designs (key features, in the box). |
| **Video, more document types** (installation manual, declaration of conformity, CAD/BIM) | Gallery video and a downloads list grouped by document type (value set `DocumentAssetType`). |
| **Warranty period, returns class** | Warranty line and returns note on the product page. |
| **Hazardous goods / lithium battery shipping status** | Delivery restrictions at basket and checkout. |
| **Allow backorders** | "Available to order" instead of "Out of stock" with no add-to-basket block. |
| **Hide price** | "Price on request" / "Sign in for price" in place of the price. |
| **Lifecycle / replacement SKU** | "This product has been replaced by…" link on discontinued products. |

## Display labels and value lists

The workbook's `display_label` (Field Dictionary, Attribute Library) and Controlled
Values `display_label` are customer-ready names, in UK English. When the backend seeds
specifications from the workbook, the storefront should use the labels the API returns,
never its own copy of the workbook, so that changes made in the admin panel show up.

## Open questions

See the admin repo's open question 30 (import contract). Storefront-specific:

- Which specifications are filters on each category (the Attribute Library's `filterable`
  column says "Review by category" for 311 of 558).
- Whether comparison shows every specification or only customer-visible, filterable ones.
