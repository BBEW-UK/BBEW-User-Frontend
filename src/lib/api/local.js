import { ApiError } from './errors';

/**
 * Browser client for this site's own interim routes (same origin, under /api), such as
 * the enquiry store that stands in until the backend builds contact enquiries
 * (docs/api-integration.md, backend request #4). They answer with the backend's
 * envelope, `{ success, data }` or `{ success: false, error }`, so errors work the same
 * way as apiRequest's. No cookies or CSRF: these routes hold no session.
 *
 * @param {string} path  Path on this site, e.g. '/api/enquiries'.
 * @param {{ method?: string, body?: unknown, signal?: AbortSignal }} [options]
 */
export async function localRequest(path, { method = 'GET', body, signal } = {}) {
  let response;
  try {
    response = await fetch(path, {
      method,
      signal,
      cache: 'no-store',
      credentials: 'same-origin',
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (error) {
    if (error?.name === 'AbortError') throw error;
    throw new ApiError({ code: 'NETWORK_ERROR', message: 'Network error' });
  }

  const payload = await response.json().catch(() => null);
  if (!response.ok || payload?.success === false) {
    throw new ApiError({
      code: payload?.error?.code ?? 'HTTP_ERROR',
      message: payload?.error?.message ?? 'Something went wrong. Try again.',
      status: response.status,
      details: payload?.error?.details,
    });
  }
  return payload?.data;
}
