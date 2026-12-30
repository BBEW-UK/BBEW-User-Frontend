'use client';

import { useId, useMemo, useState } from 'react';

import { CancelIcon, CheckCircleIcon, ShoppingCartIcon } from '@/components/icons';
import { Price, VatLabel } from '@/components/shop/Price';
import { buttonClass, textLinkClass } from '@/components/ui/button';
import { Dialog, DialogHeader } from '@/components/ui/Dialog';
import { cn } from '@/lib/cn';
import { parseQuickOrder, SAMPLE_QUICK_ORDER, skuIndex } from '@/lib/shop/quickOrder';
import { useShop } from '@/lib/shop/ShopProvider';
import { useQuote } from '@/lib/shop/useQuote';

/**
 * Quick order (build spec 7.2): paste a product code and quantity on each line; matched
 * rows are checked live, unknown codes are flagged, and Add to basket adds every match.
 * `openDialog('quick', { text })` opens it with a list already in place (a saved quick
 * order, screen 050).
 */
export function QuickOrderDialog() {
  const { catalogue, dialog, closeDialog, addMany } = useShop();
  const open = dialog?.name === 'quick';
  const [text, setText] = useState('');
  // Take the list from each new opening that brings one (state adjusted during render).
  const [openedWith, setOpenedWith] = useState(null);
  if (open && dialog !== openedWith) {
    setOpenedWith(dialog);
    if (typeof dialog.options?.text === 'string') setText(dialog.options.text);
  }
  const id = useId();

  const index = useMemo(() => skuIndex(catalogue?.products ?? []), [catalogue]);
  const rows = useMemo(
    () =>
      parseQuickOrder(text, index).map((row, i, all) => ({
        ...row,
        // Position among the matched rows, which is the quote's line order.
        quoteIndex: row.match ? all.slice(0, i).filter((r) => r.match).length : -1,
      })),
    [text, index],
  );
  const matched = rows.filter((row) => row.match);
  const lines = matched.map((row) => ({
    productId: row.match.product.id,
    variant: row.match.variant.index,
    qty: row.qty,
  }));
  const { quote } = useQuote(lines);
  const priced = quote && quote.lines.length === lines.length ? quote : undefined;
  const titleId = `${id}-title`;

  const submit = (event) => {
    event.preventDefault();
    if (lines.length === 0) return;
    addMany(lines);
    setText('');
    closeDialog();
  };

  return (
    <Dialog open={open} onClose={closeDialog} labelledBy={titleId}>
      <DialogHeader id={titleId} title="Quick order" onClose={closeDialog} tone="primary" />
      <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
          <p className="text-body text-muted">
            Paste a product code and quantity on each line. We’ll check them before you add anything.
          </p>
          <div>
            <div className="flex items-end justify-between gap-3">
              <label htmlFor={`${id}-codes`} className="text-h6">
                Product codes and quantities
              </label>
              <button type="button" onClick={() => setText(SAMPLE_QUICK_ORDER)} className={cn(textLinkClass, 'text-body')}>
                Try a sample list
              </button>
            </div>
            <textarea
              id={`${id}-codes`}
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows={5}
              spellCheck={false}
              placeholder={'FLX-10 3\nCLP-8 x2'}
              className="mt-2 w-full resize-y rounded-md border border-border-strong bg-surface p-3 font-mono text-body placeholder:text-muted"
            />
          </div>

          {rows.length > 0 ? (
            <ul aria-label="Checked lines" className="divide-y divide-border rounded-2xl border border-border">
              {rows.map((row, i) => {
                if (!row.match) {
                  return (
                    <li key={i} className="flex items-center gap-3 px-4 py-3 text-body">
                      <CancelIcon className="size-5 shrink-0 text-danger" />
                      <span className="min-w-0 flex-1">
                        <span className="font-strong">{row.code || row.line}</span>
                        <span className="block font-text text-muted">No product with this code</span>
                      </span>
                    </li>
                  );
                }
                const price = priced?.lines[row.quoteIndex];
                const { product, variant } = row.match;
                return (
                  <li key={i} className="flex items-center gap-3 px-4 py-3 text-body">
                    <CheckCircleIcon className="size-5 shrink-0 text-success" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-strong">{product.name}</span>
                      <span className="block font-text text-muted">
                        {variant.label} · {variant.sku} · Qty {row.qty}
                      </span>
                    </span>
                    {price ? <Price price={price.total} className="font-strong" /> : null}
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-4 sm:px-6">
          <p className="text-body font-text text-muted" aria-live="polite">
            {matched.length === 0 ? (
              'No products matched yet'
            ) : (
              <>
                {priced?.items ?? 0} {priced?.items === 1 ? 'item' : 'items'}
                {priced ? (
                  <>
                    {' · '}
                    <Price price={{ excVat: priced.subtotal, incVat: priced.total }} className="font-strong text-fg" />{' '}
                    <VatLabel />
                  </>
                ) : null}
              </>
            )}
          </p>
          <button type="submit" disabled={lines.length === 0} className={buttonClass({ variant: 'yellow' })}>
            <ShoppingCartIcon />
            Add to basket
          </button>
        </div>
      </form>
    </Dialog>
  );
}
