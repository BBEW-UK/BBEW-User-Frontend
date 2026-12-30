'use client';

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { useEffect } from 'react';

import { formatInteger } from '@/lib/format';
import { ease } from '@/lib/motion';

/**
 * Counts from the previous value to the new one (from 0 on first show), from the admin
 * UI kit. Screen readers get the final value only.
 *
 * Money arrives as a decimal string: the counter only animates the figure on screen and
 * always lands on `format(value)` exactly; nothing is calculated with it.
 *
 * @param {{ value: number | string, format?: (n: number) => string, durationMs?: number, className?: string }} props
 */
export function NumberCounter({ value, format = formatInteger, durationMs = 900, className }) {
  const target = Number(value) || 0;
  const reduceMotion = useReducedMotion();
  const motionValue = useMotionValue(0);
  const text = useTransform(motionValue, (v) => (v === target ? format(value) : format(v)));

  useEffect(() => {
    if (reduceMotion) {
      motionValue.set(target);
      return undefined;
    }
    const controls = animate(motionValue, target, { duration: durationMs / 1000, ease: ease.brand });
    return () => controls.stop();
  }, [target, reduceMotion, durationMs, motionValue]);

  return (
    <span className={className}>
      <motion.span aria-hidden="true" className="tabular-nums">
        {text}
      </motion.span>
      <span className="sr-only">{format(value)}</span>
    </span>
  );
}
