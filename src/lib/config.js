/**
 * Public runtime configuration. NEXT_PUBLIC_* values are inlined at build time.
 * See .env.example and docs/api-integration.md.
 */

export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api/v1'
).replace(/\/+$/, '');

/** Public origin of this storefront (canonical URLs, sitemap, Open Graph). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');

/** 'live' unless explicitly set to 'mock', so a missing variable never ships mock data. */
export const API_MODE = process.env.NEXT_PUBLIC_API_MODE === 'mock' ? 'mock' : 'live';

export const IS_MOCK = API_MODE === 'mock';

/** Auth realm used by every call from this app (ADR 0002 in BBEW-Backend). */
export const AUTH_REALM = 'storefront';

/** Password length rules mirrored from the backend policy for instant feedback only. */
export const PASSWORD_MIN = 10;
export const PASSWORD_MAX = 128;

/** Google Maps JavaScript API key for the contact page's map. Public: restrict it by website. */
export const GOOGLE_MAPS_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY || '';
