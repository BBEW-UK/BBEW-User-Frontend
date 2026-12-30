'use client';

import { createContext, use, useCallback, useMemo, useRef, useState, useSyncExternalStore } from 'react';

import { persistentStore } from './persistentStore';
import { MAX_QTY } from './quickOrder';
import { applyTax, DEFAULT_TAX, readTax } from './tax';

/**
 * Shopping state shared by every shop page and the site chrome: the catalogue the server
 * rendered with, the basket and its job name, the compare list, the VAT display, which
 * dialog is open and the toasts. It sits in the shop layout, so it survives navigation
 * (docs/architecture.md, Activity).
 *
 * The basket stays on this device until the basket API exists (backend request #2).
 */

const MAX_COMPARE = 3;
const MAX_TOASTS = 3;

/** Adds `qty` of a variant, merging with a line already in the basket. */
function addLine(lines, productId, variant, qty) {
  const key = `${productId}:${variant}`;
  const existing = lines.find((l) => l.key === key);
  if (existing) return lines.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l));
  return [...lines, { key, productId, variant, qty: Math.min(MAX_QTY, qty) }];
}

/**
 * Undo for an add: takes back what that add put in (lines it created go, merged lines
 * drop to their earlier quantity), leaving any later changes alone.
 */
function takeBack(lines, before, keys) {
  return lines.flatMap((l) => {
    if (!keys.includes(l.key)) return [l];
    const earlier = before.find((b) => b.key === l.key);
    return earlier ? [{ ...l, qty: Math.min(l.qty, earlier.qty) }] : [];
  });
}

const isLine = (l) =>
  l &&
  typeof l.key === 'string' &&
  Number.isInteger(l.qty) &&
  l.qty > 0 &&
  (typeof l.custom === 'string' || (typeof l.productId === 'string' && Number.isInteger(l.variant)));

const basketStore = persistentStore('bb.basket', [], (v) => (Array.isArray(v) ? v.filter(isLine) : []));
const jobStore = persistentStore('bb.job', '', (v) => (typeof v === 'string' ? v.slice(0, 120) : ''));
const compareStore = persistentStore('bb.compare', [], (v) =>
  Array.isArray(v) ? v.filter((id) => typeof id === 'string').slice(0, MAX_COMPARE) : [],
);

// The VAT choice lives on <html data-tax> (set before paint by taxScript), not in React.
const taxListeners = new Set();
const taxStore = {
  subscribe(listener) {
    taxListeners.add(listener);
    return () => taxListeners.delete(listener);
  },
  get: readTax,
  getServer: () => DEFAULT_TAX,
  set(mode) {
    applyTax(mode);
    for (const listener of taxListeners) listener();
  },
};

const useStore = (store) => useSyncExternalStore(store.subscribe, store.get, store.getServer);

const ShopContext = createContext(null);

/** @returns {ReturnType<typeof useShopValue>} */
export function useShop() {
  const value = use(ShopContext);
  if (!value) throw new Error('useShop must be used inside <ShopProvider>.');
  return value;
}

/**
 * @param {{ catalogue: null | { categories: object[], products: import('@/lib/services/catalogue').Product[],
 *   brands: string[], featured: object[], essentials: string[], popular: Record<string, string[]> },
 *   children: import('react').ReactNode }} props
 */
export function ShopProvider({ catalogue, children }) {
  const value = useShopValue(catalogue);
  return <ShopContext value={value}>{children}</ShopContext>;
}

function useShopValue(catalogueData) {
  const basket = useStore(basketStore);
  const job = useStore(jobStore);
  const compareIds = useStore(compareStore);
  const tax = useStore(taxStore);
  const [dialog, setDialog] = useState(/** @type {{ name: string, options?: object } | null} */ (null));
  const [toasts, setToasts] = useState(
    /** @type {{ id: number, text: string, tone: 'success' | 'info' | 'danger', undo?: () => void }[]} */ ([]),
  );
  const toastId = useRef(0);

  const catalogue = useMemo(() => {
    if (!catalogueData) return null;
    const byId = Object.fromEntries(catalogueData.products.map((p) => [p.id, p]));
    return { ...catalogueData, byId };
  }, [catalogueData]);

  const dismissToast = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  /**
   * A message in the toast stack (src/components/layout/Toast.js), with an optional
   * Undo. The toast times itself out; at most three show at once.
   *
   * @param {string} text
   * @param {{ undo?: () => void, tone?: 'success' | 'info' | 'danger' }} [options]
   */
  const flash = useCallback((text, { undo, tone = 'success' } = {}) => {
    toastId.current += 1;
    const id = toastId.current;
    setToasts((list) => [...list, { id, text, tone, undo }].slice(-MAX_TOASTS));
  }, []);

  const productName = useCallback(
    (productId, variant) => {
      const product = catalogue?.byId[productId];
      if (!product) return 'Item';
      const label = product.variants[variant]?.label;
      return label ? `${product.name}, ${label}` : product.name;
    },
    [catalogue],
  );

  /** Adds a product variant, merging with a line already in the basket. */
  const add = useCallback(
    (productId, variant = 0, qty = 1) => {
      const before = basketStore.get();
      basketStore.set((lines) => addLine(lines, productId, variant, qty));
      const name = productName(productId, variant);
      const keys = [`${productId}:${variant}`];
      flash(qty > 1 ? `Added ${qty} × ${name}` : `Added ${name}`, {
        undo: () => basketStore.set((lines) => takeBack(lines, before, keys)),
      });
    },
    [flash, productName],
  );

  /** Adds several lines at once (quick order). */
  const addMany = useCallback(
    (items) => {
      const before = basketStore.get();
      basketStore.set((lines) => items.reduce((next, i) => addLine(next, i.productId, i.variant, i.qty), lines));
      const count = items.reduce((sum, i) => sum + i.qty, 0);
      const keys = items.map((i) => `${i.productId}:${i.variant}`);
      flash(`Added ${count} ${count === 1 ? 'item' : 'items'} to your basket`, {
        undo: () => basketStore.set((lines) => takeBack(lines, before, keys)),
      });
    },
    [flash],
  );

  /** A free-text line with no price ("Can't find a part?", or a custom length). */
  const addCustom = useCallback(
    (text, qty = 1) => {
      const custom = text.trim().slice(0, 200);
      if (!custom) return;
      const key = `custom:${crypto.randomUUID()}`;
      basketStore.set((lines) => [...lines, { key, custom, qty }]);
      flash(`Added “${custom}”`, { undo: () => basketStore.set((lines) => lines.filter((l) => l.key !== key)) });
    },
    [flash],
  );

  const setQty = useCallback((key, qty) => {
    const next = Math.min(MAX_QTY, Math.max(1, Math.trunc(qty) || 1));
    basketStore.set((lines) => lines.map((l) => (l.key === key ? { ...l, qty: next } : l)));
  }, []);

  const remove = useCallback(
    (key) => {
      const before = basketStore.get();
      const index = before.findIndex((l) => l.key === key);
      const line = before[index];
      basketStore.set((lines) => lines.filter((l) => l.key !== key));
      if (line) {
        const name = line.custom ?? productName(line.productId, line.variant);
        // Undo puts the line back where it was (or tops up a line added since).
        flash(`Removed ${name}`, {
          tone: 'info',
          undo: () =>
            basketStore.set((lines) => {
              if (lines.some((l) => l.key === key)) return line.custom ? lines : addLine(lines, line.productId, line.variant, line.qty);
              const next = [...lines];
              next.splice(Math.min(index, next.length), 0, line);
              return next;
            }),
        });
      }
    },
    [flash, productName],
  );

  const clear = useCallback(() => {
    basketStore.set([]);
    jobStore.set('');
  }, []);

  const toggleCompare = useCallback(
    (productId) => {
      const current = compareStore.get();
      const name = catalogue?.byId[productId]?.name ?? 'Product';
      if (current.includes(productId)) {
        compareStore.set(current.filter((id) => id !== productId));
        flash(`Removed ${name} from compare`, { tone: 'info' });
      } else if (current.length >= MAX_COMPARE) {
        flash(`You can compare up to ${MAX_COMPARE} products. Remove one first.`, { tone: 'danger' });
      } else {
        compareStore.set([...current, productId]);
        flash(`Added ${name} to compare`);
      }
    },
    [catalogue, flash],
  );

  const removeCompare = useCallback((productId) => {
    compareStore.set((ids) => ids.filter((id) => id !== productId));
  }, []);

  const addCompare = useCallback((productId) => {
    compareStore.set((ids) => (ids.includes(productId) || ids.length >= MAX_COMPARE ? ids : [...ids, productId]));
  }, []);

  // Toasts sit above dialogs, so an Undo stays reachable when one opens.
  const openDialog = useCallback((name, options) => setDialog({ name, options }), []);
  const closeDialog = useCallback(() => setDialog(null), []);

  // Lines for products the catalogue no longer has are hidden rather than shown blank.
  const lines = useMemo(
    () => (catalogue ? basket.filter((l) => l.custom || catalogue.byId[l.productId]?.variants[l.variant]) : basket),
    [basket, catalogue],
  );
  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  const compare = useMemo(
    () => (catalogue ? compareIds.filter((id) => catalogue.byId[id]) : compareIds),
    [compareIds, catalogue],
  );

  return {
    catalogue,
    basket: lines,
    count,
    job,
    setJob: jobStore.set,
    add,
    addMany,
    addCustom,
    setQty,
    remove,
    clear,
    compare,
    maxCompare: MAX_COMPARE,
    toggleCompare,
    addCompare,
    removeCompare,
    tax,
    setTax: taxStore.set,
    dialog,
    openDialog,
    closeDialog,
    toasts,
    flash,
    dismissToast,
  };
}
