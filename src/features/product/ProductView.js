import Link from 'next/link';

import { AddIcon, ChevronRightIcon } from '@/components/icons';
import { CategoryRail } from '@/components/layout/CategoryRail';
import { OpenDialogButton } from '@/components/layout/OpenDialogButton';
import { ProductCard } from '@/components/shop/ProductCard';
import { buttonClass } from '@/components/ui/button';

import { BuyBox } from './BuyBox';
import { ProductGallery } from './ProductGallery';
import { ProductTabs } from './ProductTabs';

/**
 * Product page (build spec 6): breadcrumb; the picture with Compare and zoom; the buy
 * box (options, quantity, running total, Add to basket); Overview, Specifications and
 * Counter tips; related products; and "Can't see the part?".
 *
 * @param {{ product: import('@/lib/services/catalogue').Product, related: import('@/lib/services/catalogue').Product[] }} props
 */
export function ProductView({ product, related }) {
  const crumbs = [
    ['/', 'Home'],
    ['/products', 'Products'],
    [`/products?cat=${product.category.id}`, product.category.name],
  ];

  return (
    <main id="main">
      <CategoryRail />
      <div className="mx-auto max-w-page px-page pt-6 sm:pt-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-body font-text text-muted">
            {crumbs.map(([href, label], i) => (
              // Phones drop "Home" to keep the trail on one line (spec 10A).
              <li key={href} className={i === 0 ? 'hidden items-center gap-1 sm:flex' : 'flex items-center gap-1'}>
                <Link href={href} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-fg hover:underline">
                  {label}
                </Link>
                <ChevronRightIcon aria-hidden="true" className="size-4" />
              </li>
            ))}
            <li aria-current="page" className="font-strong text-fg">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="mt-4 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <ProductGallery product={product} />
          <div>
            <BuyBox product={product} />
            <ProductTabs product={product} className="mt-10" />
          </div>
        </div>

        {related.length > 0 ? (
          <section aria-labelledby="related-title" className="pt-section">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="related-title" className="text-h2">
                {product.check}
              </h2>
              <Link href="/products" className={buttonClass({ variant: 'quiet', className: 'px-2' })}>
                All products
                <ChevronRightIcon />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:gap-x-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        ) : null}

        <section
          data-theme="light"
          aria-labelledby="missing-part-title"
          className="mt-section flex animate-appear flex-col gap-6 rounded-3xl bg-primary p-8 text-on-primary sm:p-12 md:flex-row md:items-center md:justify-between"
        >
          <div className="max-w-xl">
            <h2 id="missing-part-title" className="text-h2">
              Can’t see the part?
            </h2>
            <p className="mt-3 text-h4 font-text">Tell us what you’re looking for. Even a rough description helps.</p>
          </div>
          <OpenDialogButton dialog="basket" options={{ focusCustom: true }} className={buttonClass({ variant: 'dark' })}>
            <AddIcon />
            Add my own item
          </OpenDialogButton>
        </section>
      </div>
    </main>
  );
}
