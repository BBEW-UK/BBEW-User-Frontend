'use client';

import { useId, useLayoutEffect, useState } from 'react';

import { CheckIcon, ViewColumnIcon, ZoomInIcon } from '@/components/icons';
import { ProductArt } from '@/components/shop/ProductArt';
import { buttonClass, iconButtonClass } from '@/components/ui/button';
import { Dialog, DialogHeader } from '@/components/ui/Dialog';
import { IconSwap } from '@/components/ui/IconSwap';
import { useShop } from '@/lib/shop/ShopProvider';

/**
 * The product picture (build spec 6): a Compare toggle above it and a zoom button that
 * opens it large.
 *
 * @param {{ product: import('@/lib/services/catalogue').Product }} props
 */
export function ProductGallery({ product }) {
  const { compare, toggleCompare } = useShop();
  const [zoomed, setZoomed] = useState(false);
  const id = useId();
  const comparing = compare.includes(product.id);

  // Transient UI closes when the page is hidden by navigation (Activity).
  useLayoutEffect(() => () => setZoomed(false), []);

  return (
    <div>
      <div className="mb-3 flex justify-end">
        <button
          type="button"
          onClick={() => toggleCompare(product.id)}
          aria-pressed={comparing}
          className={buttonClass({ variant: comparing ? 'selected' : 'outline', size: 'sm' })}
        >
          <IconSwap icon={comparing ? CheckIcon : ViewColumnIcon} iconKey={comparing ? 'on' : 'off'} />
          {comparing ? 'Comparing' : 'Compare'}
        </button>
      </div>
      <div className="relative">
        <ProductArt product={product} className="aspect-square w-full rounded-3xl" iconClassName="size-1/3" />
        <button
          type="button"
          onClick={() => setZoomed(true)}
          aria-label="Enlarge picture"
          className={iconButtonClass({ variant: 'glass', round: true, className: 'absolute right-4 bottom-4' })}
        >
          <ZoomInIcon />
        </button>
      </div>

      <Dialog open={zoomed} onClose={() => setZoomed(false)} labelledBy={`${id}-title`} variant="wide">
        <DialogHeader id={`${id}-title`} title={product.name} onClose={() => setZoomed(false)} />
        <div className="overflow-y-auto p-4 sm:p-6">
          <ProductArt product={product} className="mx-auto aspect-square w-full max-w-2xl rounded-2xl" iconClassName="size-1/3" />
        </div>
      </Dialog>
    </div>
  );
}
