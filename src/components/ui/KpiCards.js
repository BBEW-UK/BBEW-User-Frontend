'use client';

import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useId, useLayoutEffect, useState } from 'react';

import { KeyboardArrowDownIcon, NorthEastIcon } from '@/components/icons';
import { cn } from '@/lib/cn';
import { ease, spring } from '@/lib/motion';

import { Badge } from './Badge';
import { NumberCounter } from './NumberCounter';

/**
 * A row of figure cards, from the admin UI kit: they fade up in turn and count up. A card
 * with `onSelect` is a button (a toggle when it also has `selected`); with `href` it is a
 * link. Both lift on hover and show an arrow. With `initialCount`, the cards after it
 * wait behind a "Show all figures" toggle.
 *
 * `data === undefined` shows placeholders while loading; a value of null shows "—" and
 * "Not available yet".
 *
 * @typedef {{ id: string, label: string, value: (data: any) => number | string | null | undefined,
 *   format?: (n: number) => string, caption?: (data: any) => import('react').ReactNode,
 *   badge?: (data: any) => { text: string, tone?: string } | null, tone?: 'default' | 'accent' | 'ink',
 *   onSelect?: () => void, selected?: boolean, href?: string }} KpiCardConfig
 *
 * @param {{ label: string, cards: KpiCardConfig[], data: any, initialCount?: number, className?: string }} props
 */
export function KpiGrid({ label, cards, data, initialCount, className }) {
  const [expanded, setExpanded] = useState(false);
  const moreId = useId();
  // Collapse again when the route is hidden (Activity), like other transient UI.
  useLayoutEffect(() => () => setExpanded(false), []);

  const split = initialCount && initialCount < cards.length ? initialCount : cards.length;
  const first = cards.slice(0, split);
  const rest = cards.slice(split);
  const grid = 'grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4';

  return (
    <section aria-label={label} className={className}>
      <ul className={grid}>
        {first.map((card, i) => (
          <KpiItem key={card.id} card={card} data={data} index={i} />
        ))}
      </ul>
      {rest.length > 0 ? (
        <>
          <AnimatePresence initial={false}>
            {expanded ? (
              <motion.div
                key="more"
                id={moreId}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1, transitionEnd: { overflow: 'visible' } }}
                exit={{ height: 0, opacity: 0, overflow: 'hidden' }}
                transition={spring.layout}
                style={{ overflow: 'hidden' }}
              >
                <ul className={cn(grid, 'pt-3 sm:pt-4')}>
                  {rest.map((card, i) => (
                    <KpiItem key={card.id} card={card} data={data} index={i} />
                  ))}
                </ul>
              </motion.div>
            ) : null}
          </AnimatePresence>
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={expanded ? moreId : undefined}
            onClick={() => setExpanded((v) => !v)}
            className="pressable mt-2 inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 text-body font-strong text-muted hover:text-fg"
          >
            {expanded ? 'Show fewer figures' : `Show all ${cards.length} figures`}
            <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={spring.snappy} className="inline-flex">
              <KeyboardArrowDownIcon className="size-5" />
            </motion.span>
          </button>
        </>
      ) : null}
    </section>
  );
}

function KpiItem({ card, data, index }) {
  return (
    <motion.li
      className="min-w-0"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: ease.brand, delay: Math.min(index, 8) * 0.03 }}
    >
      <KpiCard card={card} data={data} />
    </motion.li>
  );
}

const TONES = {
  default: 'border-border bg-surface',
  accent: 'border-primary bg-primary-soft',
  ink: 'border-ink bg-ink text-on-ink',
};

/** One figure card. */
export function KpiCard({ card, data }) {
  const { label, tone = 'default', onSelect, href, selected } = card;
  const loading = data === undefined;
  const raw = data == null ? null : card.value(data);
  const unavailable = !loading && (raw === null || raw === undefined);
  const interactive = Boolean(onSelect || href);
  const muted = tone === 'ink' ? 'text-on-ink/75' : 'text-muted';

  const body = (
    <>
      <span className="flex items-start justify-between gap-2">
        <span className="min-w-0 text-body font-strong">{label}</span>
        {interactive ? (
          <NorthEastIcon
            className={cn(
              'size-5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none',
              tone === 'ink' ? 'text-primary' : 'text-muted',
            )}
          />
        ) : null}
      </span>
      <span className="mt-2 block text-h3">
        {loading ? (
          <span className="block h-7 w-20 animate-pulse rounded-md bg-panel" />
        ) : unavailable ? (
          <span className={muted}>—</span>
        ) : typeof raw === 'number' || card.format ? (
          <NumberCounter value={raw} format={card.format} />
        ) : (
          <span className="block truncate">{raw}</span>
        )}
      </span>
      {!loading && !unavailable && card.badge?.(data) ? (
        <span className="mt-2 block">
          <Badge tone={card.badge(data).tone}>{card.badge(data).text}</Badge>
        </span>
      ) : null}
      {loading ? (
        <span className="mt-2 block h-3.5 w-3/4 animate-pulse rounded-md bg-panel" />
      ) : unavailable ? (
        <span className={cn('mt-1 block text-caption', muted)}>Not available yet</span>
      ) : card.caption ? (
        <span className={cn('mt-1 block text-caption', muted)}>{card.caption(data)}</span>
      ) : null}
    </>
  );

  const className = cn(
    'group flex h-full w-full flex-col rounded-2xl border p-4 text-left shadow-card',
    TONES[tone],
    interactive &&
      'pressable hover:-translate-y-0.5 hover:border-border-strong motion-reduce:hover:translate-y-0',
    selected && 'border-selected ring-1 ring-selected',
  );

  if (href) {
    return (
      <Link href={href} className={className}>
        {body}
      </Link>
    );
  }
  if (onSelect) {
    return (
      <button type="button" aria-pressed={selected === undefined ? undefined : Boolean(selected)} onClick={onSelect} className={className}>
        {body}
      </button>
    );
  }
  return <div className={className}>{body}</div>;
}
