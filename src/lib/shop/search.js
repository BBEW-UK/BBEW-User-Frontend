import { textKey } from './quickOrder';

/**
 * Product search for the header suggestions and the listing's filter: every word must
 * appear in the name, brand, category, group, a SKU or the product's search terms. A
 * typed code like "flx10" also matches "FLX-10".
 *
 * @param {import('@/lib/services/catalogue').Product} product
 * @param {string} query
 */
export function matchesQuery(product, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const skus = product.variants.map((v) => v.sku);
  const haystack = [product.name, product.brand, product.category.name, product.group, product.terms, ...skus]
    .join(' ')
    .toLowerCase();
  if (q.split(/\s+/).every((word) => haystack.includes(word))) return true;
  const code = textKey(q);
  return code.length >= 3 && skus.some((sku) => textKey(sku).startsWith(code));
}

/**
 * The variant a code-like query points at ("FLX-25" → the 25 m cut), so suggestions can
 * show it; otherwise the first.
 */
export function variantForQuery(product, query) {
  const code = textKey(query);
  return product.variants.find((v) => code.length >= 3 && textKey(v.sku) === code) ?? product.variants[0];
}
