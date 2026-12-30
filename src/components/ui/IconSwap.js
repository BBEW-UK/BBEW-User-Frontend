'use client';

import { AnimatePresence, motion } from 'motion/react';

import { cn } from '@/lib/cn';
import { spring } from '@/lib/motion';

/**
 * Cross-morphs between two icons (rotate, scale and blur), from the admin UI kit: add ⇄
 * added, copy ⇄ copied, play ⇄ pause. Give `iconKey` a new value to swap.
 *
 * @param {{ icon: import('react').ComponentType<{ className?: string }>, iconKey: string, className?: string }} props
 */
export function IconSwap({ icon: Icon, iconKey, className }) {
  return (
    <span className={cn('relative inline-grid size-5 place-items-center', className)}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={iconKey}
          initial={{ opacity: 0, scale: 0.4, rotate: -90, filter: 'blur(2px)' }}
          animate={{ opacity: 1, scale: 1, rotate: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, scale: 0.4, rotate: 90, filter: 'blur(2px)' }}
          transition={spring.snappy}
          className="inline-grid size-full place-items-center"
        >
          <Icon className="size-full" />
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
