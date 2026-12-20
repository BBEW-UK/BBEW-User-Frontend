/**
 * Display formatting only, following the designs' voice rules (docs/design-system.md#voice):
 * GBP with two decimals, explicit VAT labels, DD/MM/YYYY dates, UK time zone.
 *
 * Money arrives from the API as decimal strings (Prisma Decimal). It is converted to a
 * number here purely to format it. Never calculate with money in the frontend: totals,
 * VAT and discounts come from the backend.
 */

const gbp = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const integer = new Intl.NumberFormat('en-GB');
const dateFmt = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'Europe/London',
});
const dateTimeFmt = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Europe/London',
});

/** "£12.50", or "—" when the value is missing or not a number. */
export function formatMoney(value) {
  if (value === null || value === undefined || value === '') return '—';
  const n = Number(value);
  return Number.isFinite(n) ? gbp.format(n) : '—';
}

/**
 * The label that must accompany every price (Stitch voice rules).
 * @param {boolean} includesVat
 */
export function vatLabel(includesVat) {
  return includesVat ? 'Incl. VAT' : 'Excl. VAT';
}

export function formatInteger(value) {
  const n = Number(value);
  return Number.isFinite(n) ? integer.format(Math.round(n)) : '—';
}

/** "19/12/2026" */
export function formatDate(iso) {
  return iso ? dateFmt.format(new Date(iso)) : '—';
}

/** "19/12/2026, 14:05" */
export function formatDateTime(iso) {
  return iso ? dateTimeFmt.format(new Date(iso)) : '—';
}

/** "SNAKE_CASE_ENUM" → "Snake case enum" */
export function humanize(value) {
  if (!value) return '';
  const text = String(value).toLowerCase().replace(/_/g, ' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
}
