import Link from 'next/link';

import { CableIcon, ContentPasteIcon, GridViewIcon } from '@/components/icons';
import { OpenDialogButton } from '@/components/layout/OpenDialogButton';
import { Price, VatLabel } from '@/components/shop/Price';
import { buttonClass } from '@/components/ui/button';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Magnetic } from '@/components/ui/Magnetic';
import { IS_MOCK } from '@/lib/config';

import { HotspotAdd } from './HotspotAdd';

/**
 * Hero (build spec 4.1): a yellow panel with the byline, "Just ask BB.", the welcome line,
 * Shop the range (a magnetic button, as in the admin UI kit) and Quick order; on the
 * right the scene photo (flex-hero.webp, not in the project yet) with a hotspot card that adds its product to the basket.
 *
 * @param {{ spot: import('@/lib/services/catalogue').Product | undefined }} props
 */
export function Hero({ spot }) {
  const variant = spot?.variants[0];
  return (
    <section
      data-theme="light"
      aria-labelledby="hero-title"
      className="grid animate-appear overflow-hidden rounded-3xl bg-primary text-on-primary lg:min-h-hero-fit lg:grid-cols-2"
    >
      <div className="flex flex-col justify-center gap-5 p-6 sm:p-10 lg:p-14">
        <p className="text-h5">BB Electrical Wholesalers</p>
        <h1 id="hero-title" className="text-h1-home">
          Just ask BB.
        </h1>
        <p className="max-w-md text-h4 font-text">
          One fitting or a full rewire? Our family’s here to help you find the right parts.
        </p>
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <Magnetic>
            <Link href="/products" className={buttonClass({ variant: 'dark' })}>
              <GridViewIcon />
              Shop the range
            </Link>
          </Magnetic>
          <OpenDialogButton dialog="quick" className={buttonClass({ variant: 'onPrimary' })}>
            Quick order
            <ContentPasteIcon />
          </OpenDialogButton>
        </div>
      </div>

      <div className="relative min-h-80 sm:min-h-96 lg:min-h-0">
        <ImagePlaceholder
          icon={CableIcon}
          label="A coil of black flex cable on a yellow background"
          className="absolute inset-0"
          iconClassName="size-48 sm:size-72"
        />
        {spot && variant ? (
          <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 glass-ink rounded-full border border-glass-border py-1.5 pr-1.5 pl-5 text-on-ink shadow-pop sm:inset-x-auto sm:right-8 sm:bottom-8 lg:bottom-1/4">
            <Link href={`/products/${spot.id}`} className="min-w-0 flex-1 rounded-sm">
              <span className="block truncate text-body font-strong">{spot.name}</span>
              <span className="block truncate text-caption font-text text-on-ink/75">
                {variant.label} · {IS_MOCK ? 'Example ' : ''}
                <Price price={variant.price} /> <VatLabel />
              </span>
            </Link>
            <HotspotAdd productId={spot.id} label={`Add ${spot.name}, ${variant.label} to basket`} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
