import { formatMoney } from '@/lib/format';

/**
 * Prices in the visitor's VAT choice. Both figures are rendered; CSS shows one of them
 * from <html data-tax> (globals.css), so this works in Server Components and never
 * flashes the wrong figure. Prices are the API's decimal strings, only formatted here.
 */

/** @param {{ price: { excVat: string, incVat: string }, className?: string }} props */
export function Price({ price, className }) {
  return (
    <span className={className}>
      <span className="tax-ex">{formatMoney(price.excVat)}</span>
      <span className="tax-inc">{formatMoney(price.incVat)}</span>
    </span>
  );
}

/** "Excl. VAT" or "Incl. VAT", following the toggle. */
export function VatLabel() {
  return (
    <>
      <span className="tax-ex">Excl. VAT</span>
      <span className="tax-inc">Incl. VAT</span>
    </>
  );
}

/** The figure in the other VAT mode, e.g. "£5.94 Incl. VAT" while Excl. VAT is chosen. */
export function OtherPrice({ price, className }) {
  return (
    <span className={className}>
      <span className="tax-ex">{formatMoney(price.incVat)} Incl. VAT</span>
      <span className="tax-inc">{formatMoney(price.excVat)} Excl. VAT</span>
    </span>
  );
}
