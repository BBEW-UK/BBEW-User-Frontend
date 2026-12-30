'use client';

import { cn } from '@/lib/cn';
import { useShop } from '@/lib/shop/ShopProvider';

/**
 * Incl. VAT / Excl. VAT (build spec 3.2; the draft's labels). The selected marker (ink,
 * light in dark theme) slides to the chosen half, like the admin's tab indicator. Both halves are the same width, so
 * the marker is half the switch. Where it sits comes from CSS (`tax-inc:`), so it is
 * right before hydration; aria-pressed follows once the page is interactive.
 * `compact` shrinks it in the phone header (spec 10A: logo, VAT switch, then the rest):
 * 36px tall with small labels below `sm`, each half still a 44px tap target (an
 * invisible strip above and below the button).
 *
 * @param {{ compact?: boolean, className?: string }} props
 */
export function VatToggle({ compact = false, className }) {
  const { tax, setTax } = useShop();
  const half = cn(
    'pressable relative inline-flex items-center justify-center rounded-lg font-strong whitespace-nowrap',
    compact
      ? 'h-8 px-1.5 text-meta after:absolute after:-inset-y-1.5 after:inset-x-0 xs:px-2 sm:h-11 sm:px-3 sm:text-caption sm:after:hidden'
      : 'h-11 px-3 text-caption',
  );
  return (
    <div
      role="group"
      aria-label="Show prices"
      className={cn('shrink-0 rounded-xl border border-border bg-panel p-0.5', className ?? 'inline-block')}
    >
      <div className="relative grid grid-cols-2">
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1/2 translate-x-full rounded-lg bg-selected transition-transform duration-260 ease-brand tax-inc:translate-x-0"
        />
        <button
          type="button"
          aria-pressed={tax === 'inc'}
          onClick={() => setTax('inc')}
          className={cn(half, 'text-fg hover:bg-surface-hover tax-inc:text-on-selected tax-inc:hover:bg-transparent')}
        >
          Incl. VAT
        </button>
        <button
          type="button"
          aria-pressed={tax === 'ex'}
          onClick={() => setTax('ex')}
          className={cn(half, 'text-on-selected tax-inc:text-fg tax-inc:hover:bg-surface-hover')}
        >
          Excl. VAT
        </button>
      </div>
    </div>
  );
}
