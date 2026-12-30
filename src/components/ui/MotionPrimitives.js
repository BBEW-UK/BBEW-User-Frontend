'use client';

import { AnimatePresence, motion } from 'motion/react';

import { cn } from '@/lib/cn';
import { ease, spring } from '@/lib/motion';

/**
 * Shared motion helpers aligned strictly with the Home (`/`) and Products (`/products`)
 * pages: calm `animate-appear` fade + lift, direction-aware slides, restrained spring
 * progress bars — no bouncy card lifts, tilting icons or hidden-until-scroll flicker.
 */

export function FadeIn({ children, className }) {
  return <div className={cn('animate-appear', className)}>{children}</div>;
}

export function TextReveal({ children, className }) {
  return <div className={cn('animate-appear', className)}>{children}</div>;
}

export function AnimatedIcon({ children, className }) {
  return <span className={cn('inline-grid shrink-0 place-items-center', className)}>{children}</span>;
}

export function HoverCard({ children, className }) {
  return <div className={className}>{children}</div>;
}

export function StaggerGroup({ children, className }) {
  return <div className={cn('animate-appear', className)}>{children}</div>;
}

export function StaggerItem({ children, className }) {
  return <div className={className}>{children}</div>;
}

/** Smooth state/panel crossfade matching ProductTabs/Showcase ease.brand curve. */
export function AnimatedSwap({ swapKey, className, children }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={swapKey}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.2, ease: ease.brand }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/** Spring-animated horizontal progress bar (wizards & category spend). */
export function ProgressBar({ percent, tone = 'selected', className, ariaLabel }) {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <div
      className={cn('h-2.5 overflow-hidden rounded-full bg-panel', className)}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={ariaLabel}
    >
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: clamped / 100 }}
        transition={spring.layout}
        style={{ transformOrigin: 'left' }}
        className={cn(
          'h-full w-full rounded-full',
          tone === 'primary' ? 'bg-primary' : tone === 'success' ? 'bg-success' : 'bg-selected',
        )}
      />
    </div>
  );
}

/** Spring-animated vertical bar for analytics charts (transform scaleY only). */
export function VerticalChartBar({ percent, label }) {
  const clamped = Math.max(8, Math.min(100, percent));
  return (
    <div className="flex h-40 w-full items-end rounded-lg bg-panel p-1">
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: clamped / 100 }}
        transition={{ duration: 0.35, ease: ease.brand }}
        style={{ transformOrigin: 'bottom' }}
        className="h-full w-full rounded-md bg-primary"
        aria-label={label}
      />
    </div>
  );
}
