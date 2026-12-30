'use client';

import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/cn';

const PANEL = 'min-w-0 stage:col-start-1 stage:row-start-1';

/**
 * The home page's two yellow panels. On large screens (the `stage:` variant) they share
 * one place that stays pinned under the category rail: scrolling itself fades the hero
 * out and the featured range in, and once the range is fully in the page scrolls on. The
 * progress (0 to 1) goes straight into --stage-progress, so scrolling doesn't re-render;
 * only the panel that takes clicks is state. On phones,
 * tablets, very short windows and with reduced motion they are simply stacked.
 *
 * A faded panel stays reachable: moving keyboard focus into it scrolls to where it shows.
 *
 * @param {{ hero: import('react').ReactNode, range: import('react').ReactNode }} props
 */
export function HeroStage({ hero, range }) {
  const rootRef = useRef(/** @type {HTMLDivElement | null} */ (null));
  const pinRef = useRef(/** @type {HTMLDivElement | null} */ (null));
  const holdRef = useRef(/** @type {HTMLDivElement | null} */ (null));
  const [rangeShown, setRangeShown] = useState(false);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      if (!rootRef.current || !pinRef.current || !holdRef.current) return;
      const hold = holdRef.current.offsetHeight; // 0 when the panels are stacked
      const pinned = pinRef.current.getBoundingClientRect().top - rootRef.current.getBoundingClientRect().top;
      const progress = hold > 0 ? Math.min(1, Math.max(0, pinned / hold)) : 0;
      pinRef.current.style.setProperty('--stage-progress', String(progress));
      setRangeShown(progress > 0.5);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  /** Keyboard focus moved into a panel: scroll to the end of the fade that shows it. */
  const reveal = (event, point) => {
    if (!event.target.matches(':focus-visible')) return;
    if (Number(pinRef.current?.style.getPropertyValue('--stage-progress')) === point) return;
    const hold = holdRef.current?.offsetHeight ?? 0;
    if (!hold || !rootRef.current || !pinRef.current) return;
    const start = window.scrollY + rootRef.current.getBoundingClientRect().top - parseFloat(getComputedStyle(pinRef.current).top);
    window.scrollTo({ top: start + hold * point, behavior: 'instant' });
  };

  return (
    <div ref={rootRef} className="mx-auto mt-1 max-w-page px-page sm:mt-3">
      <div ref={pinRef} className="grid grid-cols-1 gap-4 sm:gap-6 stage:sticky stage:top-stage stage:gap-0">
        <div
          onFocus={(event) => reveal(event, 0)}
          className={cn(PANEL, 'stage:stage-fade-out stage:self-start', rangeShown && 'stage:pointer-events-none')}
        >
          {hero}
        </div>
        <div
          onFocus={(event) => reveal(event, 1)}
          className={cn(PANEL, 'grid grid-cols-1 stage:stage-fade-in', !rangeShown && 'stage:pointer-events-none')}
        >
          {range}
        </div>
      </div>
      <div ref={holdRef} aria-hidden="true" className="hidden h-stage-hold stage:block" />
    </div>
  );
}
