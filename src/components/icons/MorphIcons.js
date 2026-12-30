'use client';

import { motion } from 'motion/react';
import { useId } from 'react';

import { cn } from '@/lib/cn';
import { spring } from '@/lib/motion';

/**
 * Icons that animate between states, from the admin UI kit. Generated icons can't
 * morph, so these are drawn as strokes on Lucide's 24px grid at the same 1.75 weight. They are
 * decorative (aria-hidden): the button carries the label and state.
 *
 * - MenuMorphIcon: three lines ⇄ close (a true path morph).
 * - SortArrowIcon: an arrow that turns to show ascending ⇄ descending.
 * - ThemeIcon: sun ⇄ moon, driven by CSS on [data-theme] (globals.css), so it is right
 *   before React hydrates.
 */

const STROKE = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round' };

const MENU_PATHS = {
  top: { closed: 'M4 7 L20 7', open: 'M6 6 L18 18' },
  bottom: { closed: 'M4 17 L20 17', open: 'M6 18 L18 6' },
};

/** @param {{ open: boolean, className?: string }} props */
export function MenuMorphIcon({ open, className }) {
  const state = open ? 'open' : 'closed';
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...STROKE} className={cn('size-6', className)}>
      <motion.path initial={false} animate={{ d: MENU_PATHS.top[state] }} transition={spring.snappy} />
      <motion.path
        d="M4 12 L20 12"
        initial={false}
        animate={{ opacity: open ? 0 : 1, scaleX: open ? 0.2 : 1 }}
        style={{ originX: '50%' }}
        transition={spring.snappy}
      />
      <motion.path initial={false} animate={{ d: MENU_PATHS.bottom[state] }} transition={spring.snappy} />
    </svg>
  );
}

/** @param {{ direction: 'asc' | 'desc', className?: string }} props */
export function SortArrowIcon({ direction, className }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...STROKE} className={cn('size-5', className)}>
      <motion.g
        initial={false}
        animate={{ rotate: direction === 'asc' ? 0 : 180 }}
        style={{ originX: '50%', originY: '50%' }}
        transition={spring.snappy}
      >
        <path d="M12 19 L12 5" />
        <path d="M6 11 L12 5 L18 11" />
      </motion.g>
    </svg>
  );
}

/** Sun rays: 8 strokes from r = 7.5 to r = 9.5 around the centre (12, 12). */
const RAYS = Array.from({ length: 8 }, (_, i) => {
  const a = (i * Math.PI) / 4;
  const p = (r) => [12 + r * Math.cos(a), 12 + r * Math.sin(a)].map((n) => Math.round(n * 100) / 100);
  const [x1, y1] = p(7.5);
  const [x2, y2] = p(9.5);
  return { x1, y1, x2, y2 };
});

/** @param {{ className?: string }} props */
export function ThemeIcon({ className }) {
  const maskId = `theme-bite-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...STROKE} className={cn('size-6 overflow-visible', className)}>
      <mask id={maskId}>
        <rect width="24" height="24" fill="white" stroke="none" />
        <circle className="theme-icon-bite" cx="17.5" cy="6.5" r="6.5" fill="black" stroke="none" />
      </mask>
      <circle className="theme-icon-core" cx="12" cy="12" r="8.5" fill="currentColor" stroke="none" mask={`url(#${maskId})`} />
      <g className="theme-icon-rays">
        {RAYS.map((ray, i) => (
          <line key={i} {...ray} />
        ))}
      </g>
    </svg>
  );
}
