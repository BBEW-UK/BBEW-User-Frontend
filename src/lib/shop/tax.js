/**
 * The Incl. VAT / Excl. VAT price display. No React imports: app/layout.js (a Server
 * Component) uses the inline script.
 *
 * Every price is rendered twice, in a `.tax-ex` and a `.tax-inc` element, and CSS shows
 * one of them from `data-tax` on <html> (globals.css). The script below sets that
 * attribute from the saved choice before first paint, so prices never flash the wrong
 * figure and nothing visible depends on hydration.
 */

export const TAX_STORAGE_KEY = 'bb.tax';

/** Excl. VAT unless the visitor chose otherwise (spec section 3.2). */
export const DEFAULT_TAX = 'ex';

export const taxScript = `(function(){try{if(localStorage.getItem(${JSON.stringify(TAX_STORAGE_KEY)})==="inc")document.documentElement.setAttribute("data-tax","inc")}catch(e){}})()`;

/** @param {'ex' | 'inc'} mode */
export function applyTax(mode) {
  if (mode === 'inc') document.documentElement.setAttribute('data-tax', 'inc');
  else document.documentElement.removeAttribute('data-tax');
  try {
    localStorage.setItem(TAX_STORAGE_KEY, mode);
  } catch {
    // Private browsing can refuse storage; the choice still applies to this page.
  }
}

/** @returns {'ex' | 'inc'} */
export function readTax() {
  return document.documentElement.getAttribute('data-tax') === 'inc' ? 'inc' : 'ex';
}
