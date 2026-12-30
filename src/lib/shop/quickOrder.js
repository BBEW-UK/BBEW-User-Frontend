/**
 * Quick order: turns pasted lines like "FLX-10 3", "flx10 x3" or "LKN-16, 20" into
 * product codes and quantities (spec section 7.2). Matching ignores case and punctuation.
 */

/** "FLX-10" and "flx 10" both become "FLX10". */
export function textKey(value) {
  return String(value ?? '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
}

export const SAMPLE_QUICK_ORDER = ['FLX-10 3', 'CLP-8 x2', 'LKN-20, 10', 'FAN-100 1'].join('\n');

/** Largest quantity one line accepts, so a slip of the keyboard can't add thousands. */
export const MAX_QTY = 999;

/**
 * Index of every variant by its normalised SKU.
 * @param {import('@/lib/services/catalogue').Product[]} products
 */
export function skuIndex(products) {
  const index = new Map();
  for (const product of products) {
    for (const variant of product.variants) index.set(textKey(variant.sku), { product, variant });
  }
  return index;
}

/**
 * One result per non-empty line: a match with its quantity, or the code that matched
 * nothing.
 *
 * @param {string} text
 * @param {Map<string, { product: object, variant: object }>} index
 * @returns {Array<{ line: string, code: string, qty: number, match: { product: object, variant: object } | null }>}
 */
export function parseQuickOrder(text, index) {
  return String(text ?? '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      // Code, then optionally a separator (space, comma, semicolon, colon) and a
      // quantity that may start with "x" or "×".
      const found = line.match(/^(.*?)(?:[\s,;:]+[x×*]?\s*(\d+))?\s*$/i);
      const code = (found?.[1] ?? line).trim();
      const qty = Math.min(MAX_QTY, Math.max(1, Number(found?.[2] ?? 1)));
      const match = index.get(textKey(code));
      if (match) return { line, code, qty, match };
      // "FAN 100" with no quantity: the whole line may be the code.
      const whole = index.get(textKey(line));
      if (whole) return { line, code: line, qty: 1, match: whole };
      return { line, code, qty, match: null };
    });
}
