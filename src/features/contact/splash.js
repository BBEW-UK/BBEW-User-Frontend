'use client';

import { motion } from 'motion/react';
import { useLayoutEffect, useState } from 'react';

import { cn } from '@/lib/cn';
import { ease } from '@/lib/motion';

/** How the colour spreads across the control, and how the ring runs ahead of it. */
const FILL = { duration: 0.45, ease: ease.brand };
const RING = { duration: 0.4, ease: ease.out };

/**
 * The splash colours for each kind of control: what spreads in (`fill`, `ring`) and the
 * label colour before and after.
 */
export const SPLASH = {
  /** Yellow button: ink spreads in, the label turns yellow (the brand's ink button). */
  primary: { fill: 'bg-ink', ring: 'border-ink', rest: 'text-on-primary', inked: 'text-primary' },
  /** Dark button on the light header: yellow spreads in, the label turns dark. */
  dark: { fill: 'bg-primary', ring: 'border-primary', rest: 'text-on-ink', inked: 'text-on-primary' },
};

/**
 * Hover splash for a button or link: from the point where the pointer comes in, a ring runs
 * out and a fill spreads behind it until it covers the control, then drains back when the
 * pointer leaves. Mouse and pen only; with reduced motion the fill appears without moving
 * (MotionConfig). The control needs `relative isolate overflow-hidden`, the `handlers`,
 * and `layer` as its first child; `inked` says whether it is filled, for label colours.
 *
 * @param {{ tone: keyof typeof SPLASH, disabled?: boolean }} options
 */
export function useSplash({ tone, disabled = false }) {
  const [splash, setSplash] = useState(null);
  const [inked, setInked] = useState(false);
  const colours = SPLASH[tone];

  // Activity keeps the page mounted while hidden; don't come back still filled.
  useLayoutEffect(
    () => () => {
      setInked(false);
      setSplash(null);
    },
    [],
  );

  /** @param {import('react').PointerEvent<HTMLElement>} event */
  function onPointerEnter(event) {
    if (disabled || event.pointerType === 'touch') return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    // Big enough to reach the farthest corner from where the pointer came in.
    const reach = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y));
    setSplash((current) => ({ x, y, size: reach * 2, count: (current?.count ?? 0) + 1 }));
    setInked(true);
  }

  function onPointerLeave() {
    setInked(false);
  }

  const place = splash && {
    left: splash.x,
    top: splash.y,
    width: splash.size,
    height: splash.size,
    x: '-50%',
    y: '-50%',
  };

  const layer = splash && (
    <>
      <motion.span
        aria-hidden="true"
        className={cn('pointer-events-none absolute -z-10 rounded-full', colours.fill)}
        style={place}
        initial={{ scale: 0 }}
        animate={{ scale: inked ? 1 : 0 }}
        transition={FILL}
      />
      <motion.span
        key={splash.count}
        aria-hidden="true"
        className={cn('pointer-events-none absolute -z-10 rounded-full border-2', colours.ring)}
        style={place}
        initial={{ scale: 0, opacity: 0.7 }}
        animate={{ scale: 0.9, opacity: 0 }}
        transition={RING}
      />
    </>
  );

  return {
    inked,
    layer,
    handlers: { onPointerEnter, onPointerLeave },
    /** Label colour plus the classes every splash control needs. */
    className: cn(
      'relative isolate overflow-hidden transition-colors duration-200 ease-brand',
      inked ? colours.inked : colours.rest,
    ),
  };
}
