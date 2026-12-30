import { cn } from '@/lib/cn';

/**
 * Button classes, for <button>, <a> and <Link> alike (build spec 2, "Buttons").
 *
 * - dark: ink fill (Shop the range, View product, Save job list)
 * - yellow: the brand fill, kept for purchasing actions (Add to basket, search)
 * - outline: white with a line (View all products, Print)
 * - quiet: no fill until hovered (secondary links that look like buttons)
 * - danger: red fill, for confirming a deletion; dangerOutline: an outlined delete action
 *
 * All sizes are at least 44px tall (touch targets). Every button scales to 0.96 while
 * pressed (`pressable` in globals.css), as in the admin UI kit.
 */
const VARIANTS = {
  dark: 'bg-ink text-on-ink hover:bg-ink-hover',
  yellow: 'bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-press',
  outline: 'border border-border-strong bg-surface text-fg hover:bg-surface-hover',
  quiet: 'text-fg hover:bg-surface-hover',
  // A switched-on toggle (Comparing): ink in light theme, light in dark theme.
  selected: 'bg-selected text-on-selected hover:bg-selected/85',
  // On a yellow panel: no fill until hovered.
  onPrimary: 'text-on-primary hover:bg-primary-hover',
  // Destructive confirmations (Stitch 047, 064: `bg-error`, ink on hover).
  danger: 'bg-danger text-on-danger hover:bg-ink hover:text-on-ink',
  // A delete action among outline buttons (Stitch 043, 044, 050).
  dangerOutline: 'border border-border-strong bg-surface text-danger hover:bg-surface-hover',
};

const SIZES = {
  md: 'h-12 gap-2 rounded-lg px-4 text-button',
  sm: 'h-11 gap-2 rounded-md px-3.5 text-button',
};

const BASE =
  'pressable inline-flex shrink-0 items-center justify-center whitespace-nowrap select-none disabled:cursor-not-allowed disabled:opacity-45 [&_svg]:size-5 [&_svg]:shrink-0';

/**
 * @param {{ variant?: keyof typeof VARIANTS, size?: keyof typeof SIZES, block?: boolean, className?: string }} [options]
 */
export function buttonClass({ variant = 'dark', size = 'md', block = false, className } = {}) {
  return cn(BASE, VARIANTS[variant], SIZES[size], block && 'w-full', className);
}

/**
 * Square icon-only buttons (45px in the spec; 44px here). Give the button an aria-label.
 *
 * @param {{ variant?: 'plain' | 'surface' | 'glass' | 'yellow' | 'dark' | 'selected', round?: boolean, className?: string }} [options]
 */
export function iconButtonClass({ variant = 'plain', round = false, className } = {}) {
  return cn(
    'pressable inline-grid size-11 shrink-0 place-items-center disabled:cursor-not-allowed disabled:opacity-45 [&_svg]:size-6',
    round ? 'rounded-full' : 'rounded-md',
    {
      plain: 'text-fg hover:bg-surface-hover',
      surface: 'border border-border bg-surface text-fg shadow-card hover:bg-surface-hover',
      // Frosted, for buttons over product photos and yellow panels.
      glass: 'glass-soft border border-glass-border text-fg shadow-glass hover:bg-surface',
      yellow: 'bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-press',
      dark: 'bg-ink text-on-ink hover:bg-ink-hover',
      selected: 'bg-selected text-on-selected hover:bg-selected/85',
    }[variant],
    className,
  );
}

/** Underlined text button (build spec 2, `.text-link`). */
export const textLinkClass =
  'pressable inline-flex min-h-11 items-center text-button underline decoration-1 underline-offset-4 hover:decoration-2';
