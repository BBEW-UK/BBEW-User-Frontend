'use client';

import { motion } from 'motion/react';

import { PAGE_MARKS, PAGE_SWOOSHES, PANEL_MARKS } from '@/components/layout/brandShapes';
import { entrance } from '@/lib/motion';

/**
 * The contact page's yellow background shapes (draft page 3): the two B marks top left
 * and three swooshes across the bottom, at the draft's share of the page width.
 * Decorative only, and behind the content (-z-10 inside the page's isolated context).
 */
export function ContactDecorations() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 text-primary-deep">
      {/* 234.53 of the page's 960 points: 11/45 of its width */}
      <svg viewBox={PAGE_MARKS.viewBox} className="absolute top-0 left-0 h-auto w-11/45" fill="currentColor">
        {PANEL_MARKS.paths.map((d, i) => (
          <g key={d.slice(0, 16)} transform={`translate(${PAGE_MARKS.offsets[i].join(' ')})`}>
            <motion.path
              d={d}
              initial={{ opacity: 0, x: -48, y: -48 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ ...entrance.shape, delay: 0.1 + i * 0.18 }}
            />
          </g>
        ))}
      </svg>

      <svg viewBox={PAGE_SWOOSHES.viewBox} className="absolute bottom-0 left-0 h-auto w-full" fill="none">
        {PAGE_SWOOSHES.paths.map((d, i) => (
          <motion.path
            key={d.slice(0, 16)}
            d={d}
            stroke="currentColor"
            strokeWidth={PAGE_SWOOSHES.strokeWidth}
            initial={{ opacity: 0, x: -320 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...entrance.shape, delay: 0.3 + i * 0.14 }}
          />
        ))}
      </svg>
    </div>
  );
}
