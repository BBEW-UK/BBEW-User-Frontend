import { CATEGORIES, ESSENTIALS, FEATURED, POPULAR, PRODUCTS } from '@/lib/mock/catalogue';

import { clone, defineService } from './service';

/**
 * Catalogue: categories, brands and products for the shop pages, the header search, the
 * mega menu, the basket and quick order.
 *
 * The backend's catalogue API is live (docs/api-integration.md), but its product shape
 * (variants, media, pricing per account) is not mapped yet, so only the mock
 * implementation exists: the owner's nine demo products. Live mode throws
 * ApiNotAvailableError until `live` is written; the public pages show a notice then.
 *
 * Every product the screens get has this shape. Prices are decimal strings, ex and incl.
 * VAT, worked out by the backend (here: the mock). Screens only format them.
 *
 * @typedef {{ excVat: string, incVat: string }} PricePair
 * @typedef {{ index: number, label: string, sku: string, price: PricePair, unitLabel: string }} Variant
 * @typedef {{ id: string, name: string, category: { id: string, name: string }, icon: string,
 *   caption: string, brand: string, code: string, group: string, desc: string, line: string,
 *   spec: [string, string][], ask: string, custom?: string, placeholder?: string, tip: string,
 *   check: string, related: string[], offer?: 'offers' | 'clearance', terms: string,
 *   variants: Variant[] }} Product
 */

/** Pence (mock data only) to the API's decimal string. */
const toDecimal = (pence) => (pence / 100).toFixed(2);

/** The price a mock variant would come back with from the API: ex VAT and incl. 20% VAT. */
export function mockPricePair(pence) {
  return { excVat: toDecimal(pence), incVat: toDecimal(Math.round(pence * 1.2)) };
}

/** "per 5 m cut", "per pack of 100" or "each" (spec section 8). */
function unitLabel(unit, choice) {
  if (unit === 'cut') return `per ${choice} cut`;
  if (unit === 'pack of 100') return 'per pack of 100';
  return 'each';
}

const categoryById = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

/** @returns {Product} */
function toProduct(p) {
  return {
    id: p.id,
    name: p.name,
    category: { id: p.cat, name: categoryById[p.cat].name },
    icon: p.icon,
    caption: p.caption,
    brand: p.brand,
    code: p.code,
    group: p.group,
    desc: p.desc,
    line: p.line,
    spec: p.spec,
    ask: p.ask,
    ...(p.custom ? { custom: p.custom, placeholder: p.placeholder } : {}),
    tip: p.tip,
    check: p.check,
    related: p.related,
    ...(p.offer ? { offer: p.offer } : {}),
    terms: p.terms,
    variants: p.choices.map((label, index) => ({
      index,
      label,
      sku: p.skus[index],
      price: mockPricePair(p.net[index]),
      unitLabel: unitLabel(p.unit, label),
    })),
  };
}

const products = PRODUCTS.map(toProduct);
const byId = Object.fromEntries(products.map((p) => [p.id, p]));
const pick = (ids) => ids.map((id) => byId[id]).filter(Boolean);

export const catalogueService = defineService({
  module: 'catalogue (product mapping)',
  phase: 'catalogue v1',
  mock: {
    /** @returns {Promise<{ id: string, name: string, icon: string }[]>} */
    async listCategories() {
      return clone(CATEGORIES);
    },

    /** @returns {Promise<Product[]>} */
    async listProducts() {
      return clone(products);
    },

    /** @returns {Promise<Product | null>} */
    async getProduct(id) {
      return byId[id] ? clone(byId[id]) : null;
    },

    /** Brand names, A to Z. @returns {Promise<string[]>} */
    async listBrands() {
      return [...new Set(products.map((p) => p.brand))].sort((a, b) => a.localeCompare(b, 'en-GB'));
    },

    /**
     * Everything the home page shows: the featured slider, the Trade essentials order
     * and the mega menu's popular products per category.
     */
    async getMerchandising() {
      return clone({
        featured: pick(FEATURED),
        essentials: ESSENTIALS,
        popular: POPULAR,
      });
    },
  },
});
