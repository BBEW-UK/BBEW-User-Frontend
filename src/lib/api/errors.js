/**
 * Error thrown for every failed API call. Mirrors the backend error envelope:
 * { success: false, error: { code, message, details } }.
 */
export class ApiError extends Error {
  /**
   * @param {{ code: string, message: string, status?: number, details?: unknown[] }} init
   */
  constructor({ code, message, status = 0, details = [] }) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
    this.details = Array.isArray(details) ? details : [];
  }
}

/** Thrown in live mode by services whose backend module does not exist yet. */
export class ApiNotAvailableError extends ApiError {
  /** @param {{ module: string, phase: string }} info */
  constructor({ module, phase }) {
    super({
      code: 'API_NOT_AVAILABLE',
      message: `The ${module} API is not built yet (backend ${phase}).`,
    });
    this.name = 'ApiNotAvailableError';
    this.module = module;
    this.phase = phase;
  }
}

/**
 * Customer-facing copy for backend error codes (BBEW-Backend docs/api/*.md), in British
 * English and plain words. Falls back to the server message, which is already safe to
 * show. Add codes here as each module is wired up.
 */
const MESSAGES = {
  INVALID_CREDENTIALS: 'That email and password combination is not right.',
  ACCOUNT_DISABLED: 'This account has been disabled. Contact us for help.',
  RATE_LIMITED: 'Too many attempts. Wait a few minutes and try again.',
  UNAUTHENTICATED: 'Your session has ended. Sign in again.',
  REFRESH_TOKEN_INVALID: 'Your session has ended. Sign in again.',
  CSRF_TOKEN_INVALID: 'The request could not be verified. Reload the page and try again.',
  ORIGIN_NOT_ALLOWED: 'This site is not allowed to call the API. Check CORS_ALLOWED_ORIGINS on the backend.',
  TOKEN_INVALID_OR_EXPIRED: 'This link is invalid, already used or expired. Request a new one.',
  NETWORK_ERROR: 'We cannot reach BBEW right now. Check your connection and try again.',
  NOT_FOUND: 'We could not find that. It may have been removed.',
  FORBIDDEN: 'Your account does not have access to this.',
  FILE_TOO_LARGE: 'That file is too large.',
  FILE_REQUIRED: 'Choose a file to upload.',
  FILE_INFECTED: 'Our virus scan found a problem with this file, so it was not uploaded.',
  FILE_SCAN_UNAVAILABLE: 'Uploads are paused while files cannot be checked. Try again later.',
};

const PASSWORD_DETAIL_MESSAGES = {
  TOO_SHORT: 'Use at least 10 characters.',
  TOO_LONG: 'Use 128 characters or fewer.',
  TOO_COMMON: 'This password is too common.',
  REPEATED_CHARACTER: 'Avoid repeating one character.',
  CONTAINS_PERSONAL_INFO: 'Do not include your name or email.',
  SAME_AS_CURRENT: 'Choose a password you are not already using.',
};

/** @param {unknown} error */
export function errorMessage(error) {
  if (error instanceof ApiError) {
    if (error.code === 'PASSWORD_POLICY_VIOLATION' && error.details.length > 0) {
      return error.details
        .map((d) => PASSWORD_DETAIL_MESSAGES[d?.code] ?? d?.message)
        .filter(Boolean)
        .join(' ');
    }
    return MESSAGES[error.code] ?? error.message;
  }
  return 'Something went wrong. Try again.';
}

/**
 * Field errors from a VALIDATION_ERROR response, keyed by field name.
 * @param {unknown} error
 * @returns {Record<string, string>}
 */
export function fieldErrors(error) {
  if (!(error instanceof ApiError) || error.code !== 'VALIDATION_ERROR') return {};
  const out = {};
  for (const detail of error.details) {
    // Backend shape: { location: 'body', path: 'email' | 'a.b', message, code }
    const field = typeof detail?.path === 'string' ? detail.path.split('.').at(-1) : undefined;
    if (field && !out[field]) out[field] = detail.message;
  }
  return out;
}
