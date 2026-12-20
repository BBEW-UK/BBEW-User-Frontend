'use client';

import { motion } from 'motion/react';

import { entrance } from '@/lib/motion';

import { PANEL_MARKS, PANEL_SWOOSHES, WARM_MARK } from '@/components/layout/brandShapes';

/**
 * Background shapes of the yellow panel: the B marks top left and the swooshes along
 * the bottom. Decorative only: -z-10 inside the panel's isolated stacking context keeps
 * them above its fill and below its content. Each SVG keeps the draft's viewBox and is
 * drawn at a share of the panel's width, so at 1440px it matches the draft point for
 * point.
 */
export function PanelDecorations() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 text-primary-deep">
      {/* 234.53 of the panel's 610.9 points: 5/13 of its width */}
      <svg viewBox={PANEL_MARKS.viewBox} className="absolute top-0 left-0 h-auto w-5/13" fill="currentColor">
        {PANEL_MARKS.paths.map((d, i) => (
          <motion.path
            key={d.slice(0, 16)}
            d={d}
            initial={{ opacity: 0, x: -48, y: -48 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ ...entrance.shape, delay: 0.1 + i * 0.18 }}
          />
        ))}
      </svg>

      <svg viewBox={PANEL_SWOOSHES.viewBox} className="absolute bottom-0 left-0 h-auto w-full" fill="none">
        {PANEL_SWOOSHES.paths.map((d, i) => (
          <motion.path
            key={d.slice(0, 16)}
            d={d}
            stroke="currentColor"
            strokeWidth={PANEL_SWOOSHES.strokeWidth}
            initial={{ opacity: 0, x: -320 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...entrance.shape, delay: 0.35 + i * 0.14 }}
          />
        ))}
      </svg>
    </div>
  );
}

/** The large B mark at the bottom of the warm panel. Decorative only. */
export function WarmPanelDecoration() {
  return (
    <svg
      aria-hidden="true"
      viewBox={WARM_MARK.viewBox}
      className="pointer-events-none absolute bottom-0 left-0 -z-10 h-auto w-full text-panel-warm-mark"
      fill="currentColor"
    >
      <motion.path
        d={WARM_MARK.path}
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...entrance.shape, delay: 0.5 }}
      />
    </svg>
  );
}
