import {
  ACCOUNT_CONTEXTS,
  ADDRESSES,
  CREDIT_NOTES,
  INVOICES,
  NOTIFICATIONS,
  NOTIFICATION_PREFERENCES,
  ORDERS,
  PROFILE,
  QUOTATIONS,
  RETURNS,
  SAVED_BASKETS,
  SAVED_QUICK_ORDERS,
  SESSIONS,
  SUPPORT_TICKETS,
} from '@/lib/mock/storefront';

import { clone, defineService } from './service';

/**
 * Customer account data (screens 018–077, 100).
 * Mock mode returns deterministic sample records.
 */
export const accountService = defineService({
  module: 'customer account',
  phase: 'account v1',
  mock: {
    /**
     * @param {string} [status] an order status, or 'ALL'
     * @param {{ query?: string, range?: 'all' | '12m' | '30d' | 'year', sort?: 'newest' | 'total' }} [options]
     *   search by order reference, SKU or product name; the date range and sort order
     *   are the backend's job, mocked here.
     */
    async listOrders(status = 'ALL', { query = '', range = 'all', sort = 'newest' } = {}) {
      let list = ORDERS.filter((o) => o.accountType !== 'GUEST');
      if (status && status !== 'ALL') list = list.filter((o) => o.orderStatus === status);
      const q = query.trim().toLowerCase();
      if (q) {
        list = list.filter(
          (o) =>
            o.id.toLowerCase().includes(q) ||
            o.items.some((i) => i.sku.toLowerCase().includes(q) || i.name.toLowerCase().includes(q)),
        );
      }
      const now = Date.now();
      const DAY = 86_400_000;
      if (range === '30d') list = list.filter((o) => now - Date.parse(o.date) <= 30 * DAY);
      else if (range === 'year') list = list.filter((o) => new Date(o.date).getFullYear() === new Date(now).getFullYear());
      else if (range === '12m') list = list.filter((o) => now - Date.parse(o.date) <= 365 * DAY);
      list = [...list].sort((a, b) =>
        sort === 'total' ? Number(b.totalIncVat) - Number(a.totalIncVat) : Date.parse(b.date) - Date.parse(a.date),
      );
      return clone(list);
    },
    /** Products from past orders, one line per SKU, newest first (screen 032). */
    async listReorderLines() {
      const seen = new Set();
      const lines = [];
      for (const order of ORDERS.filter((o) => o.accountType !== 'GUEST')) {
        for (const item of order.items) {
          if (seen.has(item.sku)) continue;
          seen.add(item.sku);
          lines.push({ ...item, orderId: order.id });
        }
      }
      return clone(lines);
    },
    async getOrder(id) {
      return clone(ORDERS.find((o) => o.id === id) ?? null);
    },
    async lookupGuestOrder({ orderRef, postcode }) {
      const ref = String(orderRef || '').trim().toUpperCase();
      const pc = String(postcode || '').trim().toUpperCase().replace(/\s+/g, '');
      const match = ORDERS.find(
        (o) => o.id.toUpperCase() === ref && o.shippingAddress.postcode.toUpperCase().replace(/\s+/g, '') === pc,
      );
      return clone(match ?? null);
    },
    async listQuotations() {
      return clone(QUOTATIONS);
    },
    async getQuotation(id) {
      return clone(QUOTATIONS.find((q) => q.id === id) ?? null);
    },
    async listSavedBaskets() {
      return clone(SAVED_BASKETS);
    },
    async getSavedBasket(id) {
      return clone(SAVED_BASKETS.find((b) => b.id === id) ?? null);
    },
    async listSavedQuickOrders() {
      return clone(SAVED_QUICK_ORDERS);
    },
    async listInvoices() {
      return clone(INVOICES);
    },
    async getInvoice(id) {
      return clone(INVOICES.find((i) => i.id === id) ?? null);
    },
    async listCreditNotes() {
      return clone(CREDIT_NOTES);
    },
    async getCreditNote(id) {
      return clone(CREDIT_NOTES.find((c) => c.id === id) ?? null);
    },
    async listReturns() {
      return clone(RETURNS);
    },
    async getReturn(id) {
      return clone(RETURNS.find((r) => r.id === id) ?? null);
    },
    async listAddresses(scope = 'PERSONAL') {
      return clone(ADDRESSES.filter((a) => a.scope === scope));
    },
    async getAddress(id) {
      return clone(ADDRESSES.find((a) => a.id === id) ?? null);
    },
    async listTickets() {
      return clone(SUPPORT_TICKETS);
    },
    async getTicket(id) {
      return clone(SUPPORT_TICKETS.find((t) => t.id === id) ?? null);
    },
    async listNotifications() {
      return clone(NOTIFICATIONS);
    },
    async getNotificationPreferences() {
      return clone(NOTIFICATION_PREFERENCES);
    },
    async getProfile() {
      return clone(PROFILE);
    },
    async listSessions() {
      return clone(SESSIONS);
    },
    async listContexts() {
      return clone(ACCOUNT_CONTEXTS);
    },
  },
});
