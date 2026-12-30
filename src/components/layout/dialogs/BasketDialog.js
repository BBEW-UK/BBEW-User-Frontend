'use client';

import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';

import { ContentPasteIcon, DeleteIcon, GridViewIcon, PrintIcon, SaveIcon, ShoppingCartIcon } from '@/components/icons';
import { DemoNote } from '@/components/shop/DemoNote';
import { Price } from '@/components/shop/Price';
import { ProductArt } from '@/components/shop/ProductArt';
import { buttonClass, textLinkClass } from '@/components/ui/button';
import { Dialog, DialogHeader } from '@/components/ui/Dialog';
import { ExpandingButton } from '@/components/ui/ExpandingButton';
import { NumberCounter } from '@/components/ui/NumberCounter';
import { QtyStepper } from '@/components/ui/QtyStepper';
import { IS_MOCK } from '@/lib/config';
import { formatMoney } from '@/lib/format';
import { listItemVariants, spring } from '@/lib/motion';
import { jobListText } from '@/lib/shop/jobList';
import { useShop } from '@/lib/shop/ShopProvider';
import { useQuote } from '@/lib/shop/useQuote';

/**
 * Your basket (build spec 7.1): a drawer from the right (a bottom sheet on phones) with
 * the lines (a removed line collapses away while its Undo toast shows), totals from the
 * pricing service (they count to the new figure), a free-text "Can't find a part?" line, an
 * optional job name, and Save job list / Print / Clear (with a confirm step).
 *
 * The basket stays on this device until the basket API exists (backend request #2).
 */
export function BasketDialog() {
  const shop = useShop();
  const { catalogue, basket, job, setJob, setQty, remove, clear, addCustom, dialog, closeDialog, openDialog } = shop;
  const open = dialog?.name === 'basket';
  const focusCustom = open && Boolean(dialog?.options?.focusCustom);
  const { quote } = useQuote(basket);
  const priced = quote && quote.lines.length === basket.length ? quote : undefined;
  const [confirming, setConfirming] = useState(false);
  const [custom, setCustom] = useState('');
  const customRef = useRef(null);
  const id = useId();

  useEffect(() => {
    if (focusCustom) customRef.current?.focus();
  }, [focusCustom]);

  const close = () => {
    setConfirming(false);
    closeDialog();
  };

  const describe = (line) => {
    if (line.custom) return { name: line.custom, sku: null, product: null, variant: null };
    const product = catalogue?.byId[line.productId];
    const variant = product?.variants[line.variant];
    return { name: product?.name ?? 'Item', sku: variant?.sku, product, variant };
  };

  const text = () =>
    jobListText({
      lines: basket.map((line) => {
        const d = describe(line);
        return line.custom
          ? { qty: line.qty, custom: line.custom }
          : { qty: line.qty, name: `${d.name}, ${d.variant?.label}`, sku: d.sku };
      }),
      quote: priced,
      job,
      example: IS_MOCK,
    });

  const saveJobList = () => {
    const blob = new Blob([text()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const slug = job.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    a.href = url;
    a.download = `${slug || 'job-list'}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const empty = basket.length === 0;
  const titleId = `${id}-title`;

  return (
    <>
      <Dialog open={open} onClose={close} labelledBy={titleId} variant="drawer">
        <DialogHeader id={titleId} title="Your basket" onClose={close} tone="primary" />

        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
          <DemoNote>{IS_MOCK ? 'Example prices' : 'Prices'}</DemoNote>

          {empty ? (
            <div className="rounded-2xl bg-panel p-6 text-center">
              <ShoppingCartIcon className="mx-auto size-10 text-muted" />
              <h3 className="mt-3 text-h3">What’s on the list?</h3>
              <p className="mt-2 text-body text-muted">Start with our range or paste in your product codes.</p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                <Link href="/products" onClick={close} className={buttonClass({ variant: 'dark' })}>
                  <GridViewIcon />
                  Browse products
                </Link>
                <button type="button" onClick={() => openDialog('quick')} className={buttonClass({ variant: 'quiet' })}>
                  <ContentPasteIcon />
                  Quick order
                </button>
              </div>
            </div>
          ) : (
            <ul>
              <AnimatePresence initial={false}>
                {basket.map((line, index) => {
                  const d = describe(line);
                  const price = priced?.lines[index];
                  return (
                    <motion.li
                      key={line.key}
                      layout
                      variants={listItemVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      transition={spring.layout}
                      className="overflow-hidden border-b border-border last:border-b-0"
                    >
                      <div className="flex gap-3 py-4">
                        {d.product ? (
                          <ProductArt product={d.product} decorative className="size-16 shrink-0 rounded-xl" />
                        ) : (
                          <div className="grid size-16 shrink-0 place-items-center rounded-xl bg-panel-warm text-muted">
                            <ContentPasteIcon className="size-7" />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-body font-strong">{d.name}</p>
                              <p className="text-caption font-text text-muted">
                                {d.variant ? `${d.variant.label} · ${d.sku}` : 'To check at the counter'}
                              </p>
                            </div>
                            <ExpandingButton
                              icon={DeleteIcon}
                              label="Remove"
                              aria-label={`Remove ${d.name}`}
                              tone="danger"
                              size="sm"
                              onClick={() => remove(line.key)}
                              className="-mt-1 shrink-0"
                            />
                          </div>
                          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                            <QtyStepper
                              size="sm"
                              value={line.qty}
                              onChange={(qty) => setQty(line.key, qty)}
                              label={`Quantity of ${d.name}`}
                            />
                            {price ? (
                              <div className="text-right">
                                <Price price={price.total} className="block text-body font-strong" />
                                <p className="text-caption font-text text-muted">
                                  <Price price={price.unit} /> each
                                </p>
                              </div>
                            ) : line.custom ? (
                              <p className="text-caption font-text text-muted">No price yet</p>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          )}

          {!empty && priced ? (
            <dl className="space-y-2 rounded-2xl bg-panel p-4 text-body">
              <div className="flex justify-between gap-4">
                <dt className="font-text text-muted">Subtotal Excl. VAT</dt>
                <dd className="font-strong">
                  <NumberCounter value={priced.subtotal} format={formatMoney} />
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-text text-muted">VAT (20%)</dt>
                <dd className="font-strong">
                  <NumberCounter value={priced.vat} format={formatMoney} />
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-border pt-2 text-body">
                <dt className="font-strong">Goods total Incl. VAT</dt>
                <dd className="text-h4">
                  <NumberCounter value={priced.total} format={formatMoney} />
                </dd>
              </div>
            </dl>
          ) : null}

          <form
            onSubmit={(event) => {
              event.preventDefault();
              addCustom(custom);
              setCustom('');
            }}
          >
            <label htmlFor={`${id}-custom`} className="text-h6">
              Can’t find a part?
            </label>
            <div className="mt-2 flex gap-2">
              <input
                ref={customRef}
                id={`${id}-custom`}
                value={custom}
                onChange={(event) => setCustom(event.target.value)}
                maxLength={200}
                placeholder="Describe it for the counter"
                className="h-11 min-w-0 flex-1 rounded-md border border-border-strong bg-surface px-3 text-body placeholder:text-muted"
              />
              <button type="submit" disabled={!custom.trim()} className={buttonClass({ variant: 'outline', size: 'sm' })}>
                Add
              </button>
            </div>
          </form>

          <div>
            <label htmlFor={`${id}-job`} className="flex items-baseline gap-2 text-h6">
              Job name <span className="text-caption font-text text-muted italic">Optional</span>
            </label>
            <input
              id={`${id}-job`}
              value={job}
              onChange={(event) => setJob(event.target.value.slice(0, 120))}
              placeholder="e.g. Kitchen rewire, 12 Elm Road"
              className="mt-2 h-11 w-full rounded-md border border-border-strong bg-surface px-3 text-body placeholder:text-muted"
            />
          </div>

          <p className="text-caption font-text text-muted">
            Your basket stays on this device. Save the list for the counter. No order or payment is taken.
          </p>
        </div>

        <div className="shrink-0 border-t border-border px-5 py-4 sm:px-6">
          {confirming ? (
            <div role="alert" className="space-y-3">
              <p className="text-body font-strong">Remove the job name and all items?</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    clear();
                    setConfirming(false);
                  }}
                  className={buttonClass({ variant: 'dark', size: 'sm' })}
                >
                  Clear basket
                </button>
                <button type="button" onClick={() => setConfirming(false)} className={buttonClass({ variant: 'outline', size: 'sm' })}>
                  Keep items
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" disabled={empty} onClick={saveJobList} className={buttonClass({ variant: 'dark', size: 'sm' })}>
                <SaveIcon />
                Save job list
              </button>
              <button
                type="button"
                disabled={empty}
                onClick={() => window.print()}
                className={buttonClass({ variant: 'outline', size: 'sm' })}
              >
                <PrintIcon />
                Print
              </button>
              <button
                type="button"
                disabled={empty && !job}
                onClick={() => setConfirming(true)}
                className={`${textLinkClass} ml-auto px-1 disabled:no-underline disabled:opacity-45`}
              >
                Clear
              </button>
            </div>
          )}
        </div>
      </Dialog>

      {/* Print / Save as PDF: only this block prints (globals.css). */}
      <div className="print-only" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- print block only, no optimisation needed */}
        <img src="/images/brand/bbew-logo.png" alt="" width={192} height={76} />
        <h2 className="mt-4 text-h2">Job list</h2>
        <pre className="mt-4 font-sans text-body whitespace-pre-wrap">{open && !empty ? text() : ''}</pre>
      </div>
    </>
  );
}
