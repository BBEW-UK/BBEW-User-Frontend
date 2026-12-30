import { cn } from '@/lib/cn';

const TONES = {
  neutral: 'bg-panel text-fg',
  primary: 'bg-primary text-on-primary',
  ink: 'bg-ink text-on-ink',
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-fg',
  danger: 'bg-danger-soft text-danger',
};

/**
 * A small label for a state ("In stock", "Offer"), as in the admin UI kit.
 *
 * @param {{ tone?: keyof typeof TONES, className?: string, children: import('react').ReactNode }} props
 */
export function Badge({ tone = 'neutral', className, children }) {
  return (
    <span className={cn('inline-flex h-6 items-center rounded-full px-2.5 text-meta font-strong whitespace-nowrap', TONES[tone], className)}>
      {children}
    </span>
  );
}
