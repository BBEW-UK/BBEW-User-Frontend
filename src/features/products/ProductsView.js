import { Suspense } from 'react';

import { CategoryRail } from '@/components/layout/CategoryRail';
import { CatalogueUnavailable } from '@/components/shop/CatalogueUnavailable';

import { ProductBrowser, ProductBrowserFromUrl } from './ProductBrowser';

/**
 * Our products (build spec 5). The grid renders on the server unfiltered; the filters
 * come from the URL (?cat, ?offer, ?brand, ?q, ?sort, ?view), which is read in the
 * browser inside Suspense so the page still prerenders.
 *
 * @param {{ catalogue: Awaited<ReturnType<typeof import('@/lib/server/catalogue').getShopCatalogue>> }} props
 */
export function ProductsView({ catalogue }) {
  return (
    <main id="main">
      <CategoryRail />
      {catalogue ? (
        <div className="mx-auto max-w-page px-page pt-6 sm:pt-10">
          <Suspense fallback={<ProductBrowser catalogue={catalogue} query={{}} />}>
            <ProductBrowserFromUrl catalogue={catalogue} />
          </Suspense>
        </div>
      ) : (
        <CatalogueUnavailable />
      )}
    </main>
  );
}
