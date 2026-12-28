import { cn } from '@/lib/cn';
import { entrance } from '@/lib/motion';

/** The design's page side padding (clamp(22px, 4.4vw, 72px)) on the spacing scale. */
export const PAGE_X = 'px-5.5 md:px-8 lg:px-12 xl:px-18';

/**
 * The same for the full-width sections below the hero, except that on very wide screens
 * their content stops growing at 100rem and centres (`px-wide`), so lines and cards don't
 * stretch across the whole monitor.
 */
export const SECTION_X = 'px-5.5 md:px-8 lg:px-12 xl:px-wide';

/** The design's section padding (clamp(72px, 9vw, 128px)). */
export const SECTION_Y = 'py-18 md:py-24 xl:py-32';

/** Pill buttons from the design: yellow, ink (yellow text) and outlined. */
const BUTTON =
  'inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full px-6 text-button transition-colors duration-150 ease-brand';
export const BUTTON_STYLES = {
  primary: cn(BUTTON, 'bg-primary text-on-primary hover:bg-primary-hover'),
  ink: cn(BUTTON, 'bg-ink text-primary hover:bg-ink-hover'),
  outline: cn(BUTTON, 'border border-ink text-on-primary hover:bg-glass-bright'),
};

/** Fade in while moving `y` pixels into place, starting after `delay` seconds. */
export function rise(delay, y = 18) {
  return {
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { ...entrance.item, delay },
  };
}

/** The same, once, when the element scrolls into view. */
export function reveal(delay = 0, y = 18) {
  return {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { ...entrance.item, delay },
  };
}

/**
 * The small uppercase line above a heading (the design's eyebrow, without its rule).
 *
 * @param {{ children: import('react').ReactNode, className?: string }} props
 */
export function Eyebrow({ children, className }) {
  return <p className={cn('text-micro font-strong tracking-widest uppercase', className)}>{children}</p>;
}
