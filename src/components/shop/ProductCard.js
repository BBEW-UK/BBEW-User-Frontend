'use client';

import Link from 'next/link';

import { AddIcon, CheckIcon, ViewColumnIcon } from '@/components/icons';
import { iconButtonClass } from '@/components/ui/button';
import { IconSwap } from '@/components/ui/IconSwap';
import { cn } from '@/lib/cn';
import { useBriefly } from '@/lib/hooks/useBriefly';
import { useShop } from '@/lib/shop/ShopProvider';

import { Price, VatLabel } from './Price';
import { ProductArt } from './ProductArt';

/**
 * Product card (build spec 4.4): photo, brand and code, name, first option, price and
 * unit. The compare button sits over the photo and the yellow + adds the first option;
 * both morph their icon to confirm (the admin's icon morphing).
 * `layout="list"` lays the same parts out in a row for the listing's list view.
 *
 * @param {{ product: import('@/lib/services/catalogue').Product, layout?: 'grid' | 'list', className?: string }} props
 */
export function ProductCard({ product, layout = 'grid', className }) {
  const { add, toggleCompare, compare } = useShop();
  const variant = product.variants[0];
  const comparing = compare.includes(product.id);
  const href = `/products/${product.id}`;
  const list = layout === 'list';
  const [added, flashAdded] = useBriefly();

  return (
    <article
      className={cn(
        'group relative animate-appear',
        list ? 'flex items-center gap-4 rounded-xl border border-border bg-surface p-3 sm:gap-6' : 'flex flex-col',
        className,
      )}
    >
      <Link
        href={href}
        className={cn('flex min-w-0 flex-1 rounded-xl', list ? 'items-center gap-4 sm:gap-6' : 'flex-col gap-3')}
      >
        <div className={cn('overflow-hidden', list ? 'w-24 shrink-0 rounded-xl sm:w-36' : 'w-full rounded-2xl')}>
          <ProductArt
            product={product}
            className="aspect-square transition-transform duration-260 ease-brand group-hover:scale-103"
          />
        </div>
        <div className={cn('flex min-w-0 flex-1', list ? 'flex-col gap-3 sm:flex-row sm:items-center' : 'flex-col gap-3')}>
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 text-caption font-strong text-muted">
              <span className="truncate">{product.brand}</span>
              <span aria-hidden="true" className="h-3.5 w-px shrink-0 bg-border-strong" />
              <span>{variant.sku}</span>
            </p>
            <h3 className="mt-1 text-h3">{product.name}</h3>
            <p className="mt-1 text-body font-text text-muted">
              {variant.label} · {product.desc}
            </p>
          </div>
          <div className={cn(list ? 'sm:pr-28 sm:text-right' : 'mt-auto pr-14')}>
            <Price price={variant.price} className="block text-h3" />
            <small className="block text-caption font-text text-muted">
              <VatLabel /> · {variant.unitLabel}
            </small>
          </div>
        </div>
      </Link>

      <button
        type="button"
        onClick={() => toggleCompare(product.id)}
        aria-pressed={comparing}
        aria-label={`Compare ${product.name}`}
        className={iconButtonClass({
          variant: comparing ? 'selected' : 'glass',
          round: true,
          className: cn('absolute [&_svg]:size-5', list ? 'top-3 left-3 size-9 sm:size-11' : 'top-3 right-3'),
        })}
      >
        <IconSwap icon={comparing ? CheckIcon : ViewColumnIcon} iconKey={comparing ? 'on' : 'off'} />
      </button>
      <button
        type="button"
        onClick={() => {
          add(product.id, 0, 1);
          flashAdded();
        }}
        aria-label={`Add ${product.name}, ${variant.label} to basket`}
        className={iconButtonClass({
          variant: 'yellow',
          className: cn('absolute', list ? 'right-3 bottom-3 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2' : 'right-0 bottom-0'),
        })}
      >
        <IconSwap icon={added ? CheckIcon : AddIcon} iconKey={added ? 'added' : 'add'} className="size-6" />
      </button>
    </article>
  );
}
