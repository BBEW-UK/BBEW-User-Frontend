'use client';

import { motion, useReducedMotion } from 'motion/react';

import { cn } from '@/lib/cn';

/** Material Symbols call (filled, weight 300): the handset. */
const HANDSET =
  'M775.38-140Q669-140 556-193.69q-113-53.7-211-151.7-97.61-98-151.31-210.8Q140-669 140-775.38 140-794 152.81-807t31.42-13h114.23q15.54 0 26.31 10.19 10.77 10.2 15.15 26.35l23.93 107.54q2 14.77-1.08 26.84Q359.69-637 351.31-629l-94.62 92.15q26.77 45.93 56.54 85.08t64.39 73.54q37.38 38.38 79.53 70.08 42.16 31.69 90.24 57.61l90.76-93.38q10-11 22.23-14.81 12.24-3.81 26-1.81l97.08 21.39q16.15 3.61 26.35 16.19Q820-310.38 820-294.23v110q0 18.61-13 31.42Q794-140 775.38-140Z';

/** Two signal arcs top right of the handset, inner then outer. */
const ARCS = ['M540-730A190 190 0 0 1 730-540', 'M540-870A330 330 0 0 1 870-540'];

/**
 * The ringing phone from the contact card (docs/Coming_Soon_Draft_1.pdf, page 3): a
 * handset in the text colour and two signal arcs in brand yellow. The arcs pulse
 * outwards and the handset gives a small shake now and then; both stay still with
 * reduced motion. Decorative (aria-hidden). Size it with size-*.
 *
 * @param {{ className?: string }} props
 */
export function PhoneRingingIcon({ className }) {
  const reduceMotion = useReducedMotion();

  return (
    <svg viewBox="0 -960 960 960" aria-hidden="true" focusable="false" className={cn('overflow-visible', className)}>
      <motion.path
        d={HANDSET}
        fill="currentColor"
        style={{ originX: '50%', originY: '50%' }}
        animate={{ rotate: [0, -10, 9, -7, 5, 0] }}
        transition={{ duration: 0.7, ease: 'easeInOut', delay: 1.2, repeat: Infinity, repeatDelay: 3.3 }}
      />
      {ARCS.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="78"
          strokeLinecap="round"
          animate={reduceMotion ? undefined : { opacity: [1, 0.25, 1] }}
          transition={{ duration: 1.4, ease: 'easeInOut', delay: 1.2 + i * 0.2, repeat: Infinity, repeatDelay: 2.6 }}
        />
      ))}
    </svg>
  );
}
