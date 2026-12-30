import { cn } from '@/lib/cn';
import { humanize } from '@/lib/format';

/**
 * Status pills, drawn as the Stitch account, trade and order screens draw them
 * (screens 021–100): a small rounded pill on the panel colour whose text carries the
 * meaning, `primary-soft` for work in progress, never a yellow fill (yellow is kept for
 * purchasing actions). Order, payment, fulfilment, account and trade statuses stay
 * distinct and always carry visible text, so colour is never the only signal.
 *
 * Tones:
 * - neutral: panel, main text (Processing, Returned)
 * - muted: panel, secondary text (Pending, Refunded, Draft)
 * - success: panel, green text (Paid, Delivered, In stock)
 * - danger: panel, red text (Cancelled, Expired, Overdue)
 * - warning: the Stitch warning pair (Low stock, Action required)
 * - active: primary-soft, main text (Dispatched, In transit, Under review)
 */
const TONE_MAP = {
  // Orders / Fulfilment
  PENDING: 'muted',
  PROCESSING: 'neutral',
  PICKING: 'neutral',
  UNFULFILLED: 'muted',
  DISPATCHED: 'active',
  IN_TRANSIT: 'active',
  DELIVERED: 'success',
  CANCELLED: 'danger',
  RETURNED: 'neutral',

  // Payment
  PAID: 'success',
  ON_ACCOUNT: 'active',
  REFUNDED: 'muted',
  PARTIALLY_REFUNDED: 'neutral',
  DUE: 'warning',
  OVERDUE: 'danger',

  // Quotations / Returns / Tickets / Documents
  DRAFT: 'muted',
  SUBMITTED: 'active',
  RECEIVED: 'success',
  EXPIRED: 'danger',
  OPEN: 'active',
  RESOLVED: 'success',
  ISSUED: 'success',

  // Stock
  IN_STOCK: 'success',
  LOW_STOCK: 'warning',
  OUT_OF_STOCK: 'danger',
  PRICE_CHANGED: 'active',

  // Accounts & Trade
  ACTIVE: 'success',
  RESTRICTED: 'danger',
  APPROVED: 'success',
  REJECTED: 'danger',
  CORRECTION_REQUIRED: 'warning',
  PENDING_UPDATE_REVIEW: 'warning',
};

const LABELS = {
  ON_ACCOUNT: 'On account',
  PARTIALLY_REFUNDED: 'Part refunded',
  IN_TRANSIT: 'In transit',
  PRICE_CHANGED: 'Price updated',
  IN_STOCK: 'In stock',
  LOW_STOCK: 'Low stock',
  OUT_OF_STOCK: 'Out of stock',
  PENDING_UPDATE_REVIEW: 'Pending update review',
  CORRECTION_REQUIRED: 'Action required',
  SUBMITTED: 'Under review',
};

const SOFT = {
  neutral: 'bg-panel text-fg',
  muted: 'bg-panel text-muted',
  success: 'bg-panel text-success',
  danger: 'bg-panel text-danger',
  warning: 'bg-warning-soft text-warning',
  active: 'bg-primary-soft text-fg',
};

// The larger outlined pills in detail headers (screens 030, 031): white with a coloured line.
const OUTLINE = {
  neutral: 'border-border bg-surface text-fg',
  muted: 'border-border bg-surface text-muted',
  success: 'border-success bg-surface text-success',
  danger: 'border-danger bg-surface text-danger',
  warning: 'border-warning bg-warning-soft text-warning',
  active: 'border-primary bg-primary-soft text-fg',
};

/**
 * @param {{ status: string, prefix?: string, label?: string, tone?: keyof typeof SOFT,
 *   variant?: 'soft' | 'outline', className?: string }} props
 */
export function StatusBadge({ status, prefix, label: labelOverride, tone: toneOverride, variant = 'soft', className }) {
  if (!status) return null;
  const key = String(status).toUpperCase();
  const label = labelOverride ?? LABELS[key] ?? humanize(key);
  const tone = toneOverride ?? TONE_MAP[key] ?? 'neutral';
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-strong whitespace-nowrap',
        variant === 'outline' ? cn('border px-3 py-1 text-meta', OUTLINE[tone]) : cn('px-2 py-0.5 text-meta', SOFT[tone]),
        className,
      )}
    >
      {prefix ? `${prefix}: ${label}` : label}
    </span>
  );
}
