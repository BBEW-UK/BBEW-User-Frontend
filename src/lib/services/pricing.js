import { PRODUCTS } from '@/lib/mock/catalogue';
import { delay } from '@/lib/mock/delay';

import { defineService } from './service';

/**
 * Pricing: line and basket totals for the basket drawer, quick order and the product
 * page's running total.
 *
 * The frontend never adds or multiplies money (docs/architecture.md). These totals stand
 * in for `POST /pricing/calculate` until the basket API is built (backend request #2):
 * the mock works them out in whole pence, as the backend would, and answers with
 * decimal strings. Lines with no product (free-text "Can't find a part?" items) have no
 * price.
 *
 * @typedef {{ productId?: string, variant?: number, qty: number }} QuoteLine
 * @typedef {{ excVat: string, incVat: string }} PricePair
 * @typedef {{ unit: PricePair, total: PricePair } | null} QuotedLine
 * @typedef {{ lines: QuotedLine[], items: number, subtotal: string, vat: string, total: string }} Quote
 */

const netById = Object.fromEntries(PRODUCTS.map((p) => [p.id, p.net]));
const toDecimal = (pence) => (pence / 100).toFixed(2);
const withVat = (pence) => Math.round(pence * 1.2);

export const pricingService = defineService({
  module: 'pricing (basket totals)',
  phase: 'request #2',
  mock: {
    /**
     * @param {QuoteLine[]} lines
     * @returns {Promise<Quote>}
     */
    async quote(lines) {
      await delay(80);
      let subtotal = 0;
      let items = 0;
      const quoted = lines.map((line) => {
        const qty = Math.max(0, Math.trunc(Number(line.qty) || 0));
        items += qty;
        const unit = line.productId ? netById[line.productId]?.[line.variant] : undefined;
        if (unit === undefined) return null;
        const total = unit * qty;
        subtotal += total;
        return {
          unit: { excVat: toDecimal(unit), incVat: toDecimal(withVat(unit)) },
          total: { excVat: toDecimal(total), incVat: toDecimal(withVat(total)) },
        };
      });
      const gross = withVat(subtotal);
      return {
        lines: quoted,
        items,
        subtotal: toDecimal(subtotal),
        vat: toDecimal(gross - subtotal),
        total: toDecimal(gross),
      };
    },
  },
});
