'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

import { cn } from '@/lib/cn';
import { useFinePointer } from '@/lib/hooks/useMediaQuery';
import { spring } from '@/lib/motion';

const TONES = {
  neutral: 'border-border-strong bg-surface text-fg hover:bg-surface-hover',
  primary: 'border-primary bg-primary text-on-primary hover:bg-primary-hover',
  danger: 'border-border-strong bg-surface text-fg hover:border-danger hover:bg-danger-soft hover:text-danger',
};

/**
 * Icon button that widens to show its label on hover or keyboard focus, from the admin UI
 * kit. On touch screens it stays an icon unless `showLabelOnTouch`; screen readers always
 * get the label (aria-label).
 *
 * No `layout` prop on purpose: it sits inside list rows that can leave (docs/known-issues.md).
 *
 * @param {{ icon: import('react').ComponentType<{ className?: string }>, label: string,
 *   tone?: keyof typeof TONES, size?: 'sm' | 'md', showLabelOnTouch?: boolean, className?: string,
 *   onClick?: () => void, disabled?: boolean }} props
 */
export function ExpandingButton({ icon: Icon, label, tone = 'neutral', size = 'md', showLabelOnTouch = false, className, ...props }) {
  const finePointer = useFinePointer();
  const [active, setActive] = useState(false);
  const expanded = active || (!finePointer && showLabelOnTouch);

  return (
    <button
      type="button"
      aria-label={label}
      onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(true)}
      onPointerLeave={() => setActive(false)}
      onFocus={(event) => setActive(event.currentTarget.matches(':focus-visible'))}
      onBlur={() => setActive(false)}
      className={cn(
        'pressable inline-flex min-w-11 items-center justify-center overflow-hidden rounded-full border px-2.5 text-body font-strong disabled:cursor-not-allowed disabled:opacity-45',
        size === 'sm' ? 'h-11' : 'h-12',
        TONES[tone],
        className,
      )}
      {...props}
    >
      <Icon className="size-5 shrink-0" />
      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.span
            key="label"
            aria-hidden="true"
            initial={{ width: 0, opacity: 0, marginLeft: 0 }}
            animate={{ width: 'auto', opacity: 1, marginLeft: 6 }}
            exit={{ width: 0, opacity: 0, marginLeft: 0 }}
            transition={spring.snappy}
            className="overflow-hidden pr-1 whitespace-nowrap"
          >
            {label}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </button>
  );
}
