import { formatMoney } from '@/lib/format';

/**
 * The basket as plain text, for printing and for "Save job list" (spec section 7.1).
 * Prices are the pricing service's strings, only formatted here.
 *
 * @param {{ lines: Array<{ qty: number, custom?: string, name?: string, sku?: string }>,
 *   quote?: import('@/lib/services/pricing').Quote, job?: string, example?: boolean }} input
 */
export function jobListText({ lines, quote, job, example }) {
  const out = ['BB Electrical Wholesalers', 'Job list'];
  if (job?.trim()) out.push(`Job: ${job.trim()}`);
  out.push('');

  lines.forEach((line, i) => {
    const priced = quote?.lines[i];
    const name = line.custom ? `${line.custom} (to check at the counter)` : `${line.name} (${line.sku})`;
    const price = priced ? `  ${formatMoney(priced.total.excVat)} Excl. VAT` : '';
    out.push(`${line.qty} × ${name}${price}`);
  });

  if (quote) {
    out.push(
      '',
      `Subtotal Excl. VAT: ${formatMoney(quote.subtotal)}`,
      `VAT (20%): ${formatMoney(quote.vat)}`,
      `Goods total Incl. VAT: ${formatMoney(quote.total)}`,
    );
  }
  out.push('', example ? 'Example prices. Ask the team to confirm stock and pricing.' : 'Ask the team to confirm stock and pricing.');
  return out.join('\n');
}
