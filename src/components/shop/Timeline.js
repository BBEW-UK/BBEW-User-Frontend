'use client';

import { motion } from 'motion/react';

import { CheckIcon, ClockIcon } from '@/components/icons';
import { cn } from '@/lib/cn';
import { ease } from '@/lib/motion';
import { formatDateTime } from '@/lib/format';

/**
 * Animated vertical progress timeline for order tracking, returns/refunds and approvals.
 * @param {{ steps: { label: string, date?: string, note?: string, done?: boolean }[], className?: string }} props
 */
export function Timeline({ steps, className }) {
  return (
    <ol className={cn('space-y-0', className)}>
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;
        return (
          <motion.li
            key={`${step.label}-${i}`}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.24, delay: i * 0.06, ease: ease.brand }}
            className="relative flex gap-4 pb-6 last:pb-0"
          >
            {!isLast ? (
              <motion.span
                aria-hidden="true"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.3, delay: i * 0.06 + 0.08, ease: ease.brand }}
                style={{ transformOrigin: 'top' }}
                className={cn(
                  'absolute top-8 left-4 h-[calc(100%-1.5rem)] w-px -translate-x-1/2',
                  step.done ? 'bg-success' : 'bg-border-strong',
                )}
              />
            ) : null}
            <motion.span
              initial={{ scale: 0.7, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.22, delay: i * 0.06, ease: ease.brand }}
              className={cn(
                'relative z-10 inline-grid size-8 shrink-0 place-items-center rounded-full border',
                step.done
                  ? 'border-success bg-success text-on-success'
                  : 'border-border-strong bg-surface text-muted',
              )}
            >
              {step.done ? <CheckIcon className="size-4" /> : <ClockIcon className="size-4" />}
            </motion.span>
            <div className="min-w-0 pt-0.5">
              <p className={cn('text-h5', step.done ? 'text-fg' : 'text-muted')}>{step.label}</p>
              {step.date ? (
                <p className="mt-0.5 text-caption font-medium text-muted">{formatDateTime(step.date)}</p>
              ) : null}
              {step.note ? <p className="mt-1 text-body font-text text-muted">{step.note}</p> : null}
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
