import { normaliseEnquiry, validateEnquiry } from '@/lib/enquiry';
import { addEnquiry } from '@/lib/server/enquiryStore';

/**
 * POST /api/enquiries: the contact form's interim store (backend request #4 replaces
 * it). Answers in the backend's envelope so the form handles errors the same way.
 */

const MAX_BODY_BYTES = 16 * 1024;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// Enquiries per visitor address in the last 10 minutes. In memory: it resets when the
// server restarts, which is enough to stop one visitor flooding the list.
const recent = new Map();

function fail(status, code, message, details) {
  return Response.json({ success: false, error: { code, message, details } }, { status, headers: { 'Cache-Control': 'no-store' } });
}

function tooMany(address) {
  const now = Date.now();
  for (const [key, times] of recent) {
    if (times.every((time) => now - time > WINDOW_MS)) recent.delete(key);
  }
  const times = (recent.get(address) ?? []).filter((time) => now - time <= WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  times.push(now);
  recent.set(address, times);
  return false;
}

export async function POST(request) {
  // Only this site's own pages may send enquiries.
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  if (origin) {
    let originHost = null;
    try {
      originHost = new URL(origin).host;
    } catch {}
    if (originHost !== host) return fail(403, 'ORIGIN_NOT_ALLOWED', 'This site is not allowed to send enquiries here.');
  }

  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    return fail(415, 'UNSUPPORTED_MEDIA_TYPE', 'Send the enquiry as JSON.');
  }
  const raw = await request.text();
  if (Buffer.byteLength(raw, 'utf8') > MAX_BODY_BYTES) return fail(413, 'PAYLOAD_TOO_LARGE', 'That enquiry is too long.');

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail(400, 'INVALID_JSON', 'The enquiry could not be read. Reload the page and try again.');
  }

  const errors = validateEnquiry(body);
  if (Object.keys(errors).length > 0) {
    const details = Object.entries(errors).map(([path, message]) => ({ location: 'body', path, message, code: 'INVALID' }));
    return fail(422, 'VALIDATION_ERROR', 'Check the highlighted fields.', details);
  }

  const address = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
  if (tooMany(address)) return fail(429, 'RATE_LIMITED', 'Too many attempts. Wait a few minutes and try again.');

  try {
    await addEnquiry(normaliseEnquiry(body));
  } catch (error) {
    console.error('Could not save an enquiry', error);
    return fail(500, 'ENQUIRY_NOT_SAVED', 'We could not send your enquiry. Please call us instead.');
  }
  return Response.json({ success: true, data: { received: true } }, { status: 201, headers: { 'Cache-Control': 'no-store' } });
}
