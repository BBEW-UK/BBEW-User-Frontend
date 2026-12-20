# 0001: Stack, matching the admin, in JavaScript

- **Status:** Accepted
- **Date:** 2026-12-19

## Context

The platform has one backend and two Next.js frontends (BBEW-Backend
`BBEW_BACKEND_CONTEXT.md` §2). The backend and the admin are written in JavaScript by the
owner's decision, and the admin already runs Next.js 16.5 with Cache Components,
Tailwind v4 and `motion`.

## Decision

- JavaScript (ES modules, JSX), no TypeScript.
- Same stack and versions as BBEW-Admin-Frontend: Next.js 16.5.1 (App Router,
  `cacheComponents`, `partialPrefetching`), React 19.3.1, Tailwind CSS 4.3.3 through
  `@tailwindcss/turbopack`, `motion` 15, `clsx`, ESLint with `eslint-config-next`,
  pnpm 9 and Node 24.
- Dev server on port 3000, which the backend expects (`STOREFRONT_URL`, CORS).
- Not taken from the admin until a screen needs them: dnd-kit and the admin's UI
  components. The storefront's components are rebuilt from its own designs, not copied.

## Consequences

- The admin's patterns (HTTP client, theme, services, mock mode) carry over with small
  changes, and both apps can be upgraded together.
- `motion` installed as 15.0.3 here (the admin is locked at 15.0.2). The admin's rule
  about the projection bug still applies (see `docs/known-issues.md`).
