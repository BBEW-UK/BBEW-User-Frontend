'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

import { cn } from '@/lib/cn';
import { ease, slideVariants } from '@/lib/motion';

/**
 * Direction-aware content switcher, from the admin UI kit: moving to a later tab slides
 * the content in from the right, moving back slides it in from the left. Pair with <Tabs>.
 *
 * @param {{ index: number, panelKey: string, id?: string, labelledBy?: string, className?: string,
 *   children: import('react').ReactNode }} props
 */
export function SlidePanels({ index, panelKey, id, labelledBy, className, children }) {
  // The direction comes from the previous index, worked out during render.
  const [prev, setPrev] = useState(index);
  const [direction, setDirection] = useState(0);
  if (index !== prev) {
    setDirection(index > prev ? 1 : -1);
    setPrev(index);
  }

  return (
    <div className={cn('relative overflow-x-clip', className)}>
      <AnimatePresence mode="popLayout" initial={false} custom={direction}>
        <motion.div
          key={panelKey}
          id={id}
          role={labelledBy ? 'tabpanel' : undefined}
          aria-labelledby={labelledBy}
          tabIndex={labelledBy ? 0 : undefined}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.25, ease: ease.brand }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
