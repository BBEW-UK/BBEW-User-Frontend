'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useId, useState } from 'react';

import { AddIcon } from '@/components/icons';
import { ease, spring } from '@/lib/motion';

/**
 * One accordion row (build spec 4.6's questions): the answer opens and closes with a
 * height animation, like the admin's expanding cards, and the + turns into a ×. Replaces
 * <details>, which can't animate its closing.
 *
 * @param {{ title: import('react').ReactNode, children: import('react').ReactNode }} props
 */
export function Disclosure({ title, children }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left text-h4"
        >
          {title}
          <motion.span animate={{ rotate: open ? 45 : 0 }} transition={spring.snappy} className="inline-grid shrink-0">
            <AddIcon className="size-6" />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="answer"
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: ease.brand }}
            className="overflow-hidden"
          >
            <div className="pb-4 text-body text-muted">{children}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
