import { createHash, timingSafeEqual } from 'node:crypto';

/**
 * Password check for the interim /customer-enquiry pages (server only). They use HTTP
 * Basic authentication: the browser asks for a username and password and remembers them
 * until it is closed. The credentials come from ENQUIRY_ADMIN_USER and
 * ENQUIRY_ADMIN_PASSWORD; if either is missing the pages are switched off (404).
 *
 * Basic authentication is only private over HTTPS, which the live site must use.
 */

export const ADMIN_REALM = 'BBEW customer enquiries';

/** Compares two strings in constant time (hashing first makes the lengths equal). */
function same(a, b) {
  const digest = (value) => createHash('sha256').update(value, 'utf8').digest();
  return timingSafeEqual(digest(a), digest(b));
}

/**
 * @param {string | null} authorization  The request's Authorization header.
 * @returns {'ok' | 'denied' | 'disabled'}
 */
export function checkAdminAuth(authorization) {
  const user = process.env.ENQUIRY_ADMIN_USER;
  const password = process.env.ENQUIRY_ADMIN_PASSWORD;
  if (!user || !password) return 'disabled';

  const match = /^Basic\s+([A-Za-z0-9+/=]+)$/i.exec(authorization ?? '');
  if (!match) return 'denied';
  const decoded = Buffer.from(match[1], 'base64').toString('utf8');
  const split = decoded.indexOf(':');
  if (split < 0) return 'denied';

  // Check both parts every time, so the time taken doesn't reveal which one was wrong.
  const userOk = same(decoded.slice(0, split), user);
  const passwordOk = same(decoded.slice(split + 1), password);
  return userOk && passwordOk ? 'ok' : 'denied';
}

/** Headers for every protected response: never cached, never indexed. */
export const PRIVATE_HEADERS = {
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex, nofollow',
};

/** The response for a request that fails checkAdminAuth. */
export function adminAuthFailure(result) {
  if (result === 'disabled') {
    return new Response('Not found', { status: 404, headers: { ...PRIVATE_HEADERS, 'Content-Type': 'text/plain' } });
  }
  return new Response('Sign in to see customer enquiries.', {
    status: 401,
    headers: {
      ...PRIVATE_HEADERS,
      'Content-Type': 'text/plain; charset=utf-8',
      'WWW-Authenticate': `Basic realm="${ADMIN_REALM}", charset="UTF-8"`,
    },
  });
}
