import {
  ADDRESSES,
  CREDIT_NOTES,
  INVOICES,
  QUANTITY_TIERS,
  QUOTATIONS,
  SAVED_BASKETS,
  TRADE_ANALYTICS,
  TRADE_COMPANY,
  TRADE_DISCOUNTS,
  TRADE_ORDERS,
  TRADE_PRICING_ITEMS,
} from '@/lib/mock/storefront';

import { clone, defineService } from './service';

/**
 * Trade portal data (screens 078–099).
 */
export const tradeService = defineService({
  module: 'trade account',
  phase: 'trade v1',
  mock: {
    async getCompany() {
      return clone(TRADE_COMPANY);
    },
    async getAnalytics() {
      return clone(TRADE_ANALYTICS);
    },
    async listOrders() {
      return clone(TRADE_ORDERS);
    },
    async getOrder(id) {
      return clone(TRADE_ORDERS.find((o) => o.id === id) ?? null);
    },
    async listPricing() {
      return clone(TRADE_PRICING_ITEMS);
    },
    async listDiscounts() {
      return clone(TRADE_DISCOUNTS);
    },
    async listQuantityTiers() {
      return clone(QUANTITY_TIERS);
    },
    async listQuotations() {
      return clone(QUOTATIONS);
    },
    async listSavedLists() {
      return clone(SAVED_BASKETS);
    },
    async listInvoicesAndCredits() {
      return clone({ invoices: INVOICES, creditNotes: CREDIT_NOTES });
    },
    async listBusinessAddresses() {
      return clone(ADDRESSES.filter((a) => a.scope === 'BUSINESS'));
    },
  },
});
