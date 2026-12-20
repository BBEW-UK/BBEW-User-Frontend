import Image from 'next/image';

import { BRANDS } from './content';

/** Slots per copy of the track: two periods, so one copy is wider than the strip. */
const COPY = [...BRANDS, ...BRANDS];

/** Each brand once, for screen readers. */
const NAMES = [...new Set(BRANDS.map((brand) => brand.name))];

/**
 * The trusted-by strip: supplier logos scrolling endlessly inside the outlined pill.
 *
 * The track holds the logo sequence twice and slides left by one copy, then repeats, so
 * the loop has no seam. At rest (and with reduced motion, when it never moves) the first
 * five logos sit exactly where the draft draws them. Hovering pauses it. Screen readers
 * get the brand names once instead of the repeating track. The pill is frosted glass, so
 * the yellow and the swooshes behind it show through, blurred.
 */
export function BrandStrip() {
  return (
    <div className="group glass-bright h-15.5 overflow-hidden rounded-full border-line border-on-primary pl-9.5 shadow-glass">
      <p className="sr-only">Brands we supply: {NAMES.join(', ')}.</p>
      <div aria-hidden="true" className="flex h-full w-max motion-safe:animate-marquee group-hover:animation-paused">
        {[0, 1].map((copy) =>
          COPY.map((brand, i) => (
            <div key={`${copy}-${i}-${brand.id}`} className="flex h-full w-38 shrink-0 items-center justify-center">
              <Image src={brand.src} alt="" width={brand.width} height={brand.height} className="max-w-none shrink-0" />
            </div>
          )),
        )}
      </div>
    </div>
  );
}
