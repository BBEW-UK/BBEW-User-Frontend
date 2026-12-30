'use client';

import { ThemeIcon } from '@/components/icons';
import { cn } from '@/lib/cn';
import { revealOrigin, useTheme } from '@/lib/theme/theme';

import { iconButtonClass } from './button';

/**
 * Light ⇄ dark switch with the morphing sun and moon, as in the admin.
 *
 * - Clicking switches to the opposite of what shows and saves it as the visitor's
 *   choice (until then the site follows the device).
 * - The new theme grows as a circle from the button (View Transitions), or switches
 *   instantly with reduced motion.
 * - The icon is keyed on [data-theme] in CSS, so it is right before hydration; the
 *   label and aria-pressed follow once the page is interactive.
 *
 * @param {{ className?: string }} props
 */
export function ThemeToggle({ className }) {
  const { resolved, setTheme } = useTheme();
  const isDark = resolved === 'dark';
  return (
    <button
      type="button"
      aria-label="Dark theme"
      aria-pressed={isDark}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={(event) => setTheme(isDark ? 'light' : 'dark', { origin: revealOrigin(event) })}
      className={iconButtonClass({ round: true, className: cn('[&_svg]:size-5.5', className) })}
    >
      <ThemeIcon />
    </button>
  );
}
