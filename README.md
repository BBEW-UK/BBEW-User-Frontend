# BBEW Storefront

Customer website for the BBEW UK electrical wholesale platform: the public shop, Retail
customer accounts and the Trade customer area. Built with Next.js (App Router) in
**JavaScript** with Tailwind CSS v4 and `motion`. It talks to
[BBEW-Backend](../BBEW-Backend) over its versioned REST API. The staff admin panel is a
separate app, [BBEW-Admin-Frontend](../BBEW-Admin-Frontend).

Mobile first: every screen is designed for a 390px phone, then scales up to tablet and a
1440px desktop.

> **Status (20 Dec 2026): shop pages.** The coming soon and contact pages are gone. `/`
> is the shop home, with `/products` and `/products/[id]`, built from the owner's
> [build spec](docs/BBEW_build_spec_for_Claude_Code.md): header with search and the
> Incl./Excl. VAT switch, category rail and mega menu, basket drawer, quick order,
> compare, trade account and footer. They run on the spec's nine demo products in mock
> mode; the live catalogue isn't mapped yet and the basket stays on the device until the
> basket API exists. Product photos are placeholders ([docs/MISSING_ASSETS.md](docs/MISSING_ASSETS.md)).

## Quick start

Requirements: Node.js 24 LTS (`.nvmrc`) and pnpm 9.

```bash
pnpm install
cp .env.example .env.local   # defaults to mock mode
pnpm dev                     # http://localhost:3000
```

Port 3000 matches the backend's `STOREFRONT_URL` and its CORS allowlist.

## Scripts

| Command      | What it does                                   |
| ------------ | ---------------------------------------------- |
| `pnpm dev`   | Dev server on port 3000                        |
| `pnpm build` | Production build (also validates prerendering) |
| `pnpm start` | Serve the production build on port 3000        |
| `pnpm lint`  | ESLint (Next.js core-web-vitals + React hooks) |

## Environment

| Variable                   | Default                        | Purpose                                               |
| -------------------------- | ------------------------------ | ----------------------------------------------------- |
| `NEXT_PUBLIC_API_BASE_URL` | `http://localhost:4000/api/v1` | BBEW API base                                         |
| `NEXT_PUBLIC_SITE_URL`     | `http://localhost:3000`        | This site's public URL (canonical links, Open Graph)  |
| `NEXT_PUBLIC_API_MODE`     | `live`                         | `mock` = sample data for modules the API lacks; `live` = real API |

All three are inlined at build time, so rebuild after changing them. Unset mode means
`live`, so a forgotten variable can never ship mock data.

Server-only variables for the interim enquiry store (until the backend takes contact
enquiries; `docs/api-integration.md`):

| Variable                 | Default                 | Purpose                                                  |
| ------------------------ | ----------------------- | -------------------------------------------------------- |
| `ENQUIRY_ADMIN_USER`     | none                    | Username for `/customer-enquiry`                         |
| `ENQUIRY_ADMIN_PASSWORD` | none                    | Its password. Without both, the page answers 404         |
| `ENQUIRY_STORE_FILE`     | `.data/enquiries.json`  | Where enquiries are saved. Needs a lasting disk          |

Enquiries received through the old contact form are listed at `/customer-enquiry`,
with a "Download Excel" button. The form itself was removed on 20/12/2026.

## Design

The look is fixed by two sources (ADR 0002):

1. **[docs/BBEW_Website_Style_Guide.pdf](docs/BBEW_Website_Style_Guide.pdf)**, from the
   client's designer, sets the colours, fonts, type scale and weights.
2. **[docs/designs/](docs/designs/)** (Stitch, 133 screens at 390px and 1440px) sets the
   layout, components, radii, spacing, glass surfaces, elevation and motion.

This storefront follows them **strictly**, more closely than the admin does. Read
[docs/design-system.md](docs/design-system.md) before building any screen.

## Documentation

| Document                                           | Read it for                                               |
| -------------------------------------------------- | --------------------------------------------------------- |
| [docs/design-system.md](docs/design-system.md)     | Tokens, type scale, strict-design rules, Stitch → token map |
| [docs/screens.md](docs/screens.md)                 | Every design, grouped by area, with its planned route and backend dependency |
| [docs/architecture.md](docs/architecture.md)       | Structure, rendering model, auth, data flow, conventions  |
| [docs/api-integration.md](docs/api-integration.md) | What the backend offers the storefront today, mock vs live |
| [docs/open-questions.md](docs/open-questions.md)   | Decisions still needed                                    |
| [docs/known-issues.md](docs/known-issues.md)       | Known library issues and workarounds                      |
| [docs/decisions/](docs/decisions/)                 | Architecture decision records                             |

Coding agents: read [AGENTS.md](AGENTS.md) first.

## Layout

```text
src/
  app/                    routes only (thin page.js files), globals.css (tokens)
  features/<screen>/      the view for each screen (added with the first screen)
  components/
    icons/                Lucide icon registry (import icons only from here)
    ui/                   design-system components (buttons, Dialog, QtyStepper…)
    layout/               header, category rail, footer, shop dialogs, toast
    shop/                 BBEW components shared by shop screens (product card, prices)
  lib/
    api/                  HTTP client and errors
    services/             one module per backend module (mock or live)
    mock/                 deterministic sample data
    hooks/                useResource, media queries
    shop/                 basket, VAT display, compare and dialog state; quick order parsing
    server/               cached catalogue reads for public pages; interim enquiry store
    theme/                light / dark / system theme
    config.js format.js motion.js cn.js
docs/                     project documentation, the style guide and the designs
```
