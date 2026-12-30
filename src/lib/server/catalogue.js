import { cacheLife, cacheTag } from 'next/cache';

import { ApiNotAvailableError } from '@/lib/api/errors';
import { catalogueService } from '@/lib/services/catalogue';

/**
 * Cached catalogue reads for the public pages, which render on the server (ADR 0005).
 * Each returns null in live mode while the catalogue service has no live implementation,
 * so the pages can show a notice instead of failing the build.
 */

async function orNull(read) {
  try {
    return await read();
  } catch (error) {
    if (error instanceof ApiNotAvailableError) return null;
    throw error;
  }
}

/**
 * Everything the shop chrome needs on every page: the mega menu, header search, basket,
 * quick order and compare all work from this.
 */
export async function getShopCatalogue() {
  'use cache';
  cacheLife('hours');
  cacheTag('catalogue');
  return orNull(async () => {
    const [categories, products, brands, merchandising] = await Promise.all([
      catalogueService.listCategories(),
      catalogueService.listProducts(),
      catalogueService.listBrands(),
      catalogueService.getMerchandising(),
    ]);
    return { categories, products, brands, ...merchandising };
  });
}

/** One product for its page, or null when it does not exist (or live mode). */
export async function getProduct(id) {
  'use cache';
  cacheLife('hours');
  cacheTag('catalogue', `product:${id}`);
  return orNull(() => catalogueService.getProduct(id));
}

/** Product ids to prerender at build time. */
export async function getProductIds() {
  'use cache';
  cacheLife('hours');
  cacheTag('catalogue');
  const products = await orNull(() => catalogueService.listProducts());
  return products?.map((p) => p.id) ?? [];
}
