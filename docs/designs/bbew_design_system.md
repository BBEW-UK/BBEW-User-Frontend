---
name: "BBEW — British Electrical Commerce"
description: "An Apple-inspired, precision-engineered UK electrical wholesale and retail e-commerce design system built on pure white surfaces, crisp black typography, frosted glass navigation, and selective brand yellow purchasing actions."
---

## Overview

BBEW combines the visual sophistication and calm product focus of Apple UK with the operational speed and technical clarity of a modern British electrical wholesale platform. Designed for UK electricians, electrical contractors, procurement teams, and domestic customers, the interface avoids crowded catalogue clutter in favour of generous white space, studio-lit product photography, and frictionless purchasing workflows.

The visual language pairs **Minimalism** with **Glassmorphism**: pure white (`#FFFFFF`) dominates the canvas, Apple grey (`#F5F5F7`) grounds product photography and secondary surfaces, and translucent frosted glass (`rgba(255, 255, 255, 0.85)`, `blur(24px)`) elevates sticky navigation, category mega-menus, filter bars, Quick Order modals, and the comparison tray without obscuring product details.

## Colors

White (`#FFFFFF`) is the dominant background colour, paired with `#1D1D1F` charcoal for primary body copy and `#111111` for high-impact headlines and primary navigation. Brand yellow (`#FFD600`) is reserved strictly for primary purchasing actions (Quick Order, Add to Basket, Search CTA), active focus rings, and trade-exclusive accents. Saturated colours are prohibited outside of the four semantic merchandising tags: genuine discount red (`#B91C1C`), new arrival / in-stock green (`#166534`), best-seller charcoal (`#27272A`), and trade-exclusive pale yellow (`#FFF3B0`).

- **Primary (`#FFD600`):** Used for primary purchasing CTAs (`Quick Order`, `Add to Basket`, search submit) with `#111111` text.
- **Surface (`#FFFFFF`) & Surface Secondary (`#F5F5F7`):** Pure white page canvas and card bodies; soft neutral grey for product photo frames, input wells, and subtle section contrast.
- **Brand Black (`#111111`) & Surface Dark (`#171717`):** Used for the announcement bar, All Categories trigger, selected dark promotional cards, and primary headings.
- **Semantic Tags:** `#B91C1C` (Genuine Discount), `#166534` (New / In Stock), `#27272A` (Best Seller / Featured), `#FFF3B0` (Trade Exclusive).

```yaml
colors:
  primary: "#FFD600"
  on-primary: "#111111"
  primary-hover: "#F2C900"
  primary-pressed: "#E6BD00"
  primary-soft: "#FFF9DB"
  on-primary-soft: "#111111"
  trade-badge: "#FFF3B0"
  on-trade-badge: "#111111"
  surface: "#FFFFFF"
  on-surface: "#1D1D1F"
  surface-secondary: "#F5F5F7"
  on-surface-secondary: "#1D1D1F"
  surface-dark: "#171717"
  on-surface-dark: "#FFFFFF"
  brand-black: "#111111"
  on-brand-black: "#FFFFFF"
  charcoal: "#27272A"
  on-charcoal: "#FFFFFF"
  text-secondary: "#6E6E73"
  outline: "#E5E5E7"
  error: "#B91C1C"
  on-error: "#FFFFFF"
  success: "#166534"
  on-success: "#FFFFFF"
  warning: "#92400E"
  on-warning: "#FFFFFF"
  warning-soft: "#FEF3C7"
```

## Typography

BBEW pairs three controlled Google Fonts: **Poppins** for marketing and promotional headings, **Inter** (variable weight 400–700) for all functional navigation, forms, tables, and product specifications, and **Manrope** (700–800) for trade account headings, KPI values, financial summaries, and prices. All financial figures, VAT breakdowns, SKU/MPN codes, and quantity tables use `tabular-nums`. Every level above `32px` provides a `-mobile` counterpart for 390px viewports.

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 60px
    letterSpacing: -1.96px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.8px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -1px
  headline-lg-mobile:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.6px
  headline-sm:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.3px
  title-lg:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.4px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.1px
  title-sm:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: -0.1px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 18px
  label-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
  label-xs:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
```

## Layout & Spacing

The storefront uses a **12-column desktop grid** up to `1760px` maximum content width, targeting `1440px` and `1920px` desktop viewports (with 5 product columns at 1440px and 6 at 1920px), `768px` tablet (3 columns), and `390px` mobile (2 columns). Desktop side margins are `48px`–`64px`, mobile margins are `16px`, and grid gaps are `16px`–`20px`. Compact hero (`300px`–`340px` desktop) and offer strip (`140px`–`170px`) ensure the Explore Products catalogue begins high in the viewport.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 64px
  page-margin: 48px
  page-margin-mobile: 16px
```

## Elevation & Depth

Hierarchy relies on tonal surface shifts (`#FFFFFF` cards on `#FFFFFF` or `#F5F5F7` wells) and crisp `1px` `#E5E5E7` borders rather than heavy drop shadows. Translucent frosted glass (`rgba(255, 255, 255, 0.85)` with `backdrop-filter: blur(24px) saturate(140%)`, `1px solid rgba(255, 255, 255, 0.65)`, and `0 8px 32px rgba(0, 0, 0, 0.04)`) is applied selectively to the sticky header, category mega-menu, sticky filter/VAT toolbar, Quick Order modal perimeter, basket drawer, and floating product comparison tray. Technical product specifications and product photography always sit on opaque `#FFFFFF` or `#F5F5F7` surfaces for maximum legibility.

## Shapes

Corners are precision-rounded to feel tactile yet architectural: `16px`–`20px` on product cards, `24px`–`28px` on bento hero cards and the Quick Order modal, and `10px`–`12px` on buttons and form controls (minimum `44px` height for touch and desktop click comfort).

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 24px
  3xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Motion is restrained (`150ms`–`260ms`) using `cubic-bezier(0.22, 1, 0.36, 1)` for drawers and mega-menus. Only `transform`, `opacity`, and `color` are animated. Product imagery scales subtly (`1.03`) on hover, and all transitions respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  hover-menu:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  drawer-enter:
    duration: 260ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  modal-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
```

## Voice & Content Strategy

Copy is written in **British English** for UK electricians, contractors, procurement teams, and domestic buyers. All prices use **GBP (£)** with two decimal places (`£12.50`), explicit VAT labelling (`Incl. VAT` / `Excl. VAT`), UK metric units (`mm`, `m`, `kg`, `W`, `A`, `V`, `IP65`), `DD/MM/YYYY` dates, and UK postcode formats (`SW1A 1AA`). Action labels are direct and verb-led (`Quick Order`, `Add to Basket`, `View Details`, `Compare`, `Apply for Trade Account`), avoiding hype or fabricated countdowns.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
