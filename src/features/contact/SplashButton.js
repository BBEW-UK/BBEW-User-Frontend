'use client';

import { motion } from 'motion/react';

import { cn } from '@/lib/cn';

import { useSplash } from './splash';

/**
 * The yellow submit button with the ink hover splash (see useSplash). Pass the button's
 * layout and shape classes, not its colours: the splash owns those.
 *
 * @param {import('motion/react').HTMLMotionProps<'button'>} props
 */
export function SplashButton({ children, className, disabled, ...props }) {
  const splash = useSplash({ tone: 'primary', disabled });
  return (
    <motion.button
      {...props}
      {...splash.handlers}
      disabled={disabled}
      className={cn('bg-primary', splash.className, className)}
    >
      {splash.layer}
      {children}
    </motion.button>
  );
}
