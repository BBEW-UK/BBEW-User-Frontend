'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useId, useState } from 'react';

import { KeyboardArrowDownIcon } from '@/components/icons';
import { cn } from '@/lib/cn';
import { ease, spring } from '@/lib/motion';

/**
 * A card that grows in place to show its details, from the admin UI kit. The card
 * animates its size with `layout`, so cards below glide out of the way instead of jumping.
 * Controlled (expanded + onExpandedChange) or not (defaultExpanded).
 *
 * @param {{ summary: import('react').ReactNode, children: import('react').ReactNode,
 *   expanded?: boolean, onExpandedChange?: (expanded: boolean) => void, defaultExpanded?: boolean,
 *   className?: string }} props
 */
export function ExpandableCard({ summary, children, expanded: controlled, onExpandedChange, defaultExpanded = false, className }) {
  const [uncontrolled, setUncontrolled] = useState(defaultExpanded);
  const expanded = controlled ?? uncontrolled;
  const contentId = useId();

  function toggle() {
    const next = !expanded;
    if (controlled === undefined) setUncontrolled(next);
    onExpandedChange?.(next);
  }

  return (
    <motion.article
      layout
      transition={spring.layout}
      style={{ borderRadius: 16 }}
      className={cn(
        'overflow-hidden border bg-surface transition-colors duration-150',
        expanded ? 'border-border-strong' : 'border-border',
        className,
      )}
    >
      <motion.div layout="position">
        <button
          type="button"
          onClick={toggle}
          aria-expanded={expanded}
          aria-controls={contentId}
          className="flex min-h-14 w-full items-center gap-3 px-4 py-3 text-left"
        >
          <span className="min-w-0 flex-1">{summary}</span>
          <motion.span
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={spring.snappy}
            className="grid size-8 shrink-0 place-items-center rounded-full bg-panel text-muted"
          >
            <KeyboardArrowDownIcon className="size-5" />
          </motion.span>
        </button>
      </motion.div>
      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.div
            key="content"
            id={contentId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: ease.brand }}
          >
            <div className="border-t border-border p-4">{children}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.article>
  );
}
