'use client';

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useRef, useState } from 'react';

import { SendIcon } from '@/components/icons';
import { MaybeLink } from '@/components/ui/MaybeLink';
import { cn } from '@/lib/cn';
import { useMediaQuery } from '@/lib/hooks/useMediaQuery';

import { BENEFITS, FINAL_CTA, PROCESS } from './content';
import { BUTTON_STYLES, Eyebrow, reveal, SECTION_X, SECTION_Y } from './parts';

/**
 * When the benefit cards play as a scroll-linked stack: tablet and up, tall enough to pin
 * the whole section, and not with reduced motion. Same query as the `stack:` variant.
 */
const STACK_QUERY = '(min-width: 48rem) and (min-height: 33rem) and (prefers-reduced-motion: no-preference)';

/** Smooths the scroll progress a little, so the cards glide rather than tick. */
const STACK_SMOOTHING = { stiffness: 220, damping: 32, restDelta: 0.001 };

/**
 * The pile, in the order the cards arrive: the yellow middle card first, then each of the
 * others lands on top of the one before. `order` is the arrival (0 first), `tilt` the angle
 * it comes in at and `layer` keeps each later card over the ones before.
 */
const STACK = [
  { order: 1, tilt: 8, layer: 'z-10' },
  { order: 0, tilt: -6, layer: 'z-0' },
  { order: 2, tilt: -8, layer: 'z-20' },
];

/** The share of the scroll where each arrival starts, and how long it takes. */
const ARRIVALS = [0.02, 0.37, 0.72];
const STACK_SPAN = 0.24;

/** How far a card sits back for each card on top of it: it rises a little and shrinks. */
const PEEK = { y: -22, scale: 0.05 };

/**
 * Phones: the cards stack as a deck while the column scrolls. Yellow comes first, and each
 * card sticks under the header a little lower than the last, so the next slides over it.
 */
const DECK = ['max-md:order-2 max-md:top-23', 'max-md:order-1 max-md:top-20', 'max-md:order-3 max-md:top-26'];

/**
 * "Less searching. More getting on with it.": three cards, the middle one yellow. On larger
 * screens the section pins while it scrolls and the cards rise in one by one into a pile,
 * each landing on top of the last; on phones they stack as a deck while the column scrolls
 * (DECK). Short screens and reduced motion get the plain row.
 */
export function Benefits() {
  const trackRef = useRef(null);
  const stacked = useMediaQuery(STACK_QUERY);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 0.5', 'end end'] });
  const progress = useSpring(scrollYProgress, STACK_SMOOTHING);

  /** Scrolls back to where the card that arrives `order`-th lies on top of the pile. */
  function bringToTop(order) {
    const section = trackRef.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    // The same span as useScroll's offset: section top at mid-screen → section end at the bottom.
    const from = top - window.innerHeight * 0.5;
    const to = top + section.offsetHeight - window.innerHeight;
    const share = ARRIVALS[order] + STACK_SPAN + 0.04;
    window.scrollTo({ top: from + share * (to - from), behavior: 'smooth' });
  }

  return (
    <section
      ref={trackRef}
      aria-labelledby="benefits-title"
      className={cn('relative bg-surface text-fg', SECTION_X, SECTION_Y, 'stack:h-card-stack stack:py-0')}
    >
      <div className="stack:sticky stack:top-0 stack:flex stack:h-svh stack:flex-col stack:justify-center stack:overflow-clip stack:pt-22 stack:pb-6">
        <motion.div className="mb-11 max-w-190 stack:mb-8" {...reveal()}>
          <Eyebrow className="mb-4">{BENEFITS.eyebrow}</Eyebrow>
          <h2 id="benefits-title" className="mb-4 text-h2 tracking-tight text-balance">
            {BENEFITS.title}
          </h2>
          <p className="max-w-150 text-body text-muted">{BENEFITS.intro}</p>
        </motion.div>

        <div className={cn('grid gap-4', stacked ? 'mx-auto w-full max-w-140 pt-12' : 'md:grid-cols-3')}>
          {BENEFITS.cards.map((card, i) =>
            stacked ? (
              <StackedCard
                key={`stack-${card.title}`}
                card={card}
                index={i}
                progress={progress}
                onBringToTop={bringToTop}
              />
            ) : (
              <BenefitCard
                key={card.title}
                card={card}
                index={i}
                className={cn('max-md:sticky', DECK[i])}
                {...reveal(0.08 * i)}
              />
            ),
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * A benefit card in the pile: it rises in, tilted, as `progress` reaches its arrival, then
 * sits back a step (up a little, a little smaller) as each later card lands on top of it.
 * All three share one grid cell, so they lie on one another.
 *
 * Only the top card takes the pointer. Clicking the edge of a card further down the pile,
 * or tabbing to its link, scrolls back to where that card is on top (`onBringToTop`).
 *
 * @param {{
 *   card: object,
 *   index: number,
 *   progress: import('motion/react').MotionValue<number>,
 *   onBringToTop: (order: number) => void,
 * }} props
 */
function StackedCard({ card, index, progress, onBringToTop }) {
  const { order, tilt, layer } = STACK[index];
  const start = ARRIVALS[order];
  const arrive = [start, start + STACK_SPAN];

  // How many cards lie on top: 0 until the next one starts to land, then 1, then 2.
  // e.g. the first card: progress [0, 0.37, 0.61, 0.72, 0.96] → depth [0, 0, 1, 1, 2].
  const later = ARRIVALS.slice(order + 1).flatMap((at) => [at, at + STACK_SPAN]);
  const depth = useTransform(
    progress,
    [0, ...later, 1].slice(0, Math.max(later.length + 1, 2)),
    [0, ...later.map((_, k) => Math.floor(k / 2) + (k % 2))].concat(later.length ? [] : [0]),
  );

  const back = {
    y: useTransform(depth, (level) => level * PEEK.y),
    scale: useTransform(depth, (level) => 1 - level * PEEK.scale),
  };
  const rise = {
    y: useTransform(progress, arrive, ['70vh', '0vh']),
    rotate: useTransform(progress, arrive, [tilt, 0]),
    opacity: useTransform(progress, [start, start + 0.06], [0, 1]),
  };

  // Whether the card has landed, and whether others lie on it.
  const [place, setPlace] = useState({ landed: false, buried: false });
  useMotionValueEvent(progress, 'change', (share) => {
    const next = { landed: share >= start + STACK_SPAN * 0.8, buried: depth.get() > 0.5 };
    setPlace((current) => (current.landed === next.landed && current.buried === next.buried ? current : next));
  });
  const onTop = place.landed && !place.buried;

  /** @param {import('react').SyntheticEvent} event */
  function bringUp(event) {
    if (onTop) return;
    event.preventDefault();
    event.stopPropagation();
    onBringToTop(order);
  }

  return (
    <motion.div className={cn('pointer-events-none col-start-1 row-start-1 grid origin-top', layer)} style={back}>
      <BenefitCard
        card={card}
        index={index}
        className={cn('shadow-card', place.landed && 'pointer-events-auto', place.buried && 'cursor-pointer')}
        style={rise}
        onClickCapture={bringUp}
        onFocusCapture={() => !onTop && onBringToTop(order)}
      />
    </motion.div>
  );
}

/** @param {{ card: object, index: number } & import('motion/react').HTMLMotionProps<'article'>} props */
function BenefitCard({ card, index, className, ...motionProps }) {
  const yellow = index === 1;
  return (
    <motion.article
      className={cn(
        'flex min-h-44 flex-col items-start rounded-lg border border-border p-6 sm:p-7 md:min-h-56 md:p-5.5 lg:p-7',
        yellow ? 'bg-primary text-on-primary' : 'bg-panel-warm',
        className,
      )}
      {...motionProps}
    >
      <h3 className="mb-2 text-h3">{card.title}</h3>
      <p className="max-w-82 text-small font-text">{card.text}</p>
      <MaybeLink
        href={card.href}
        className="group mt-auto inline-flex min-h-11 items-center gap-2 pt-6 text-tag font-strong"
      >
        {card.link}
        <SendIcon className="size-4.5 transition-transform duration-150 ease-brand group-hover:translate-x-1 group-hover:-translate-y-0.5" />
      </MaybeLink>
    </motion.article>
  );
}

/** How the glow trails the pointer: quick, with a little drift. */
const FOLLOW = { stiffness: 150, damping: 20, mass: 0.6 };

/**
 * "From the counter to the screen.": the launch stages on ink. A soft yellow circle
 * follows the mouse around the section (mouse only, and not with reduced motion).
 */
export function Process() {
  const reduceMotion = useReducedMotion();
  const [glowing, setGlowing] = useState(false);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, FOLLOW);
  const y = useSpring(pointerY, FOLLOW);

  /** @param {import('react').PointerEvent<HTMLElement>} event */
  function follow(event, jump = false) {
    if (event.pointerType !== 'mouse' || reduceMotion) return;
    const box = event.currentTarget.getBoundingClientRect();
    const left = event.clientX - box.left;
    const top = event.clientY - box.top;
    if (jump) {
      // Start where the pointer came in, rather than flying in from the corner.
      x.jump(left);
      y.jump(top);
    }
    pointerX.set(left);
    pointerY.set(top);
    if (!glowing) setGlowing(true);
  }

  return (
    <section
      aria-labelledby="process-title"
      onPointerEnter={(event) => follow(event, true)}
      onPointerMove={(event) => follow(event)}
      onPointerLeave={() => setGlowing(false)}
      className={cn(
        'relative isolate grid items-center gap-8 overflow-hidden bg-ink text-on-ink md:grid-cols-2 md:gap-16 xl:gap-25',
        SECTION_X,
        SECTION_Y,
      )}
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 -z-10 -mt-12 -ml-12 size-24 rounded-full bg-primary/30 blur-xs"
        style={{ x, y }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={glowing ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      />

      <motion.div {...reveal()}>
        <Eyebrow className="mb-5.5">{PROCESS.eyebrow}</Eyebrow>
        <h2 id="process-title" className="mb-4 max-w-125 text-h2 tracking-tight text-balance">
          {PROCESS.title}
        </h2>
        <p className="max-w-150 text-body opacity-80">{PROCESS.intro}</p>
      </motion.div>

      <motion.div
        aria-label={PROCESS.label}
        role="group"
        className="relative overflow-hidden rounded-2xl border border-on-ink/20 bg-on-ink/5 p-5.5 md:p-7.5"
        {...reveal(0.1)}
      >
        <ol className="relative">
          {PROCESS.stages.map((stage, i) => (
            <li
              key={stage.title}
              className="flex items-center gap-3.5 border-b border-on-ink/15 py-4.5 last:border-b-0"
              aria-current={stage.active ? 'step' : undefined}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'grid size-8 shrink-0 place-items-center rounded-full border text-micro',
                  stage.active ? 'border-primary bg-primary text-on-primary' : 'border-on-ink/40',
                )}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="min-w-0 flex-1">
                <strong className="block text-h6">{stage.title}</strong>
                <span className="mt-0.5 block text-micro opacity-60">{stage.text}</span>
                {/* Narrow phones: the state goes under the text, so the title keeps its width. */}
                <span
                  aria-hidden="true"
                  className="mt-1.5 block text-micro font-strong tracking-wider text-primary uppercase sm:hidden"
                >
                  {stage.state}
                </span>
              </span>
              <span className="shrink-0 text-micro font-strong tracking-wider text-primary uppercase max-sm:sr-only">
                {stage.state}
              </span>
            </li>
          ))}
        </ol>
        <p className="relative mt-5 text-micro opacity-55">{PROCESS.note}</p>
      </motion.div>
    </section>
  );
}

/** "Be ready when the new site opens.": the yellow call to action on ink. */
export function FinalCta() {
  return (
    <section aria-labelledby="final-title" className={cn('bg-ink pb-18 xl:pb-27.5', SECTION_X)}>
      <motion.div
        className="flex flex-col items-start gap-7 rounded-2xl bg-primary p-6 text-on-primary sm:p-7.5 md:flex-row md:items-center md:justify-between lg:p-15"
        {...reveal()}
      >
        <div>
          <h2 id="final-title" className="max-w-170 text-h2 tracking-tight text-balance">
            {FINAL_CTA.title}
          </h2>
          <p className="mt-2.5 text-small font-text">{FINAL_CTA.text}</p>
        </div>
        <a
          href="#launch-updates"
          className={cn(BUTTON_STYLES.ink, 'group h-13 w-full shrink-0 whitespace-nowrap sm:w-auto sm:min-w-47.5')}
        >
          {FINAL_CTA.action}
          <SendIcon className="size-5 transition-transform duration-150 ease-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </motion.div>
    </section>
  );
}
