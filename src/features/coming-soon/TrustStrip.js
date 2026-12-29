'use client';

import { animate, useInView, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import { BRANDS, HERO } from './content';

/**
 * The foot of the yellow panel (docs/bbew-coming-soon.html): "200+ trade companies trust
 * BBEW" centred on its own, then the frosted strip of supplier logos, also centred. The
 * number counts up once when it comes into view; with reduced motion it simply shows 200+.
 */
export function TrustStrip() {
  return (
    <div className="mx-auto flex max-w-212.5 flex-col items-center gap-4">
      <p className="flex items-center justify-center gap-3">
        <TrustNumber />
        <span className="max-w-42 text-left text-tag font-strong">
          {HERO.trustLabel}
          <span className="mt-1 block text-micro font-text opacity-75">{HERO.trustNote}</span>
        </span>
      </p>
      <ul
        aria-label="Brands we supply"
        className="glass-bright flex w-full items-center gap-4 rounded-xl border border-glass-bright-border px-3 py-5 shadow-glass sm:gap-10 sm:px-6 md:gap-6 lg:gap-9 xl:gap-12"
      >
        {BRANDS.map((brand) => (
          // Width shared by shape, so every logo is equally tall and they stay on one line.
          <li key={brand.id} className="min-w-0" style={{ flex: `${brand.width / brand.height} 1 0%` }}>
            <Image
              src={brand.src}
              alt={brand.name}
              width={brand.width}
              height={brand.height}
              className="h-auto w-full brightness-0"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

function TrustNumber() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(null);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const controls = animate(0, HERO.trustCount, {
      duration: 0.9,
      ease: [0.33, 1, 0.68, 1],
      onUpdate: (latest) => setValue(Math.round(latest)),
      onComplete: () => setValue(null),
    });
    return () => controls.stop();
  }, [inView, reduceMotion]);

  return (
    <span ref={ref} className="font-title text-h1-product leading-none tracking-tight whitespace-nowrap">
      <span aria-hidden="true">{value ?? `${HERO.trustCount}+`}</span>
      <span className="sr-only">{HERO.trustCount}+</span>
    </span>
  );
}
