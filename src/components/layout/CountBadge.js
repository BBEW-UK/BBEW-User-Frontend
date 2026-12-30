'use client';

import { AnimatePresence, motion } from 'motion/react';

import { cn } from '@/lib/cn';
import { spring } from '@/lib/motion';

/**
 * A small count (basket items, products to compare). It pops in when the count first
 * appears and the number pops on every change. Hidden from screen readers: the control
 * it sits on carries the count in its label.
 *
 * @param {{ count: number, tone?: 'primary' | 'ink', className?: string }} props
 */
export function CountBadge({ count, tone = 'primary', className }) {
  return (
    <AnimatePresence initial={false}>
      {count > 0 ? (
        <motion.span
          key="badge"
          aria-hidden="true"
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0 }}
          transition={spring.snappy}
          className={cn(
            'inline-grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-meta font-strong',
            tone === 'primary' ? 'bg-primary text-on-primary' : 'bg-selected text-on-selected',
            className,
          )}
        >
          <motion.span key={count} initial={{ scale: 1.5 }} animate={{ scale: 1 }} transition={spring.snappy}>
            {count}
          </motion.span>
        </motion.span>
      ) : null}
    </AnimatePresence>
  );
}
