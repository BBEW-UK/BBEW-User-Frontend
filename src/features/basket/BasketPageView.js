'use client';

import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useState } from 'react';

import {
  AddIcon,
  ArrowForwardIcon,
  CheckIcon,
  DeleteIcon,
  PrintIcon,
  SaveIcon,
  ShoppingCartIcon,
} from '@/components/icons';
import { Breadcrumbs, EmptyState, PageContainer, PageHeader, SectionCard, inputClass } from '@/components/shop/PageShell';
import { Price, VatLabel } from '@/components/shop/Price';
import { ProductArt } from '@/components/shop/ProductArt';
import { ProductGrid } from '@/components/shop/ProductGrid';
import { buttonClass, iconButtonClass } from '@/components/ui/button';
import { IconSwap } from '@/components/ui/IconSwap';
import { NumberCounter } from '@/components/ui/NumberCounter';
import { QtyStepper } from '@/components/ui/QtyStepper';
import { IS_MOCK } from '@/lib/config';
import { formatMoney } from '@/lib/format';
import { useBriefly } from '@/lib/hooks/useBriefly';
import { ease, listItemVariants } from '@/lib/motion';
import { jobListText } from '@/lib/shop/jobList';
import { useShop } from '@/lib/shop/ShopProvider';
import { useQuote } from '@/lib/shop/useQuote';

/**
 * Full Shopping Basket page (bbew_shopping_basket_desktop_1440px / mobile_390px).
 * Works alongside the basket drawer, sharing the same ShopProvider state.
 */
export function BasketPageView() {
  const { catalogue, basket, job, setJob, setQty, remove, addCustom, clear, flash } = useShop();
  const [customText, setCustomText] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);
  const [savedFlash, flashSaved] = useBriefly();
  const { quote } = useQuote(basket);
  const recs = (catalogue?.products ?? []).slice(0, 4);

  const handleSave = () => {
    const text = jobListText({
      lines: basket.map((line) => {
        if (line.custom) return { qty: line.qty, custom: line.custom };
        const product = catalogue?.byId[line.productId];
        const variant = product?.variants[line.variant];
        return { qty: line.qty, name: `${product?.name ?? 'Item'}, ${variant?.label}`, sku: variant?.sku };
      }),
      quote,
      job,
      example: IS_MOCK,
    });
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const slug = job.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    a.href = url;
    a.download = `${slug || 'job-list'}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    flashSaved();
    flash('Saved job list to your device', { tone: 'success' });
  };

  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Your basket' }]} />
      <PageHeader
        title="Your basket."
        subtitle="Review quantities, add unlisted items for the counter, save a job list or continue to checkout."
        actions={
          <div className="flex flex-wrap gap-2">
            <Link href="/quick-order" className={buttonClass({ variant: 'outline', size: 'sm' })}>
              Quick order
            </Link>
            <Link href="/bulk-order" className={buttonClass({ variant: 'outline', size: 'sm' })}>
              Bulk order
            </Link>
          </div>
        }
      />

      {basket.length === 0 ? (
        <EmptyState
          icon={ShoppingCartIcon}
          title="Your next project starts here."
          description="Your basket is currently empty. Browse our electrical range or paste SKUs into Quick Order."
          action={
            <>
              <Link href="/products" className={buttonClass({ variant: 'dark' })}>
                Browse products
              </Link>
              <Link href="/quick-order" className={buttonClass({ variant: 'outline' })}>
                Use Quick order
              </Link>
            </>
          }
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <SectionCard title={`Items (${quote?.items ?? 0})`} bodyClassName="p-0">
              <ul className="divide-y divide-border overflow-hidden">
                <AnimatePresence initial={false}>
                  {basket.map((line, index) => {
                    const product = line.productId ? catalogue?.byId[line.productId] : null;
                    const variant = product?.variants[line.variant];
                    const quoted = quote?.lines?.[index];

                    return (
                      <motion.li
                        key={line.key}
                        variants={listItemVariants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        transition={{ duration: 0.22, ease: ease.brand }}
                        className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-4">
                          {product ? (
                            <ProductArt product={product} className="size-20 shrink-0 rounded-xl" />
                          ) : (
                            <div className="grid size-20 shrink-0 place-items-center rounded-xl bg-panel text-muted">
                              <AddIcon className="size-6" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="text-h5 text-fg">
                              {product ? (
                                <Link href={`/products/${product.id}`} className="hover:underline">
                                  {product.name}
                                </Link>
                              ) : (
                                line.custom
                              )}
                            </p>
                            <p className="mt-0.5 text-caption text-muted">
                              {variant ? `${variant.label} · ${variant.sku} · ${variant.unitLabel}` : 'Custom item for counter review — price confirmed on quote'}
                            </p>
                            {quoted?.unit ? (
                              <p className="mt-1 text-caption font-medium text-muted">
                                <Price price={quoted.unit} /> <VatLabel /> each
                              </p>
                            ) : null}
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                          <QtyStepper
                            value={line.qty}
                            label={`Quantity for ${product?.name ?? line.custom}`}
                            onChange={(qty) => setQty(line.key, qty)}
                          />
                          <div className="min-w-24 text-right">
                            {quoted?.total ? (
                              <>
                                <Price price={quoted.total} className="text-h5 text-fg" />
                                <p className="text-meta text-muted"><VatLabel /></p>
                              </>
                            ) : (
                              <span className="text-caption text-muted">TBC</span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => remove(line.key)}
                            aria-label={`Remove ${product?.name ?? line.custom}`}
                            className={iconButtonClass({ variant: 'plain', className: 'text-muted hover:text-danger' })}
                          >
                            <DeleteIcon />
                          </button>
                        </div>
                      </motion.li>
                    );
                  })}
                </AnimatePresence>
              </ul>
            </SectionCard>

            <SectionCard title="Can’t find a part?" description="Describe an unlisted item for our counter team to check.">
              <form
                className="flex flex-col gap-2 sm:flex-row"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!customText.trim()) return;
                  addCustom(customText, 1);
                  setCustomText('');
                }}
              >
                <label htmlFor="basket-custom" className="sr-only">Describe the part</label>
                <input
                  id="basket-custom"
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="e.g. 20 mm galvanised saddle pack"
                  className={inputClass}
                />
                <button type="submit" className={buttonClass({ variant: 'dark' })}>
                  <AddIcon />
                  Add item
                </button>
              </form>
            </SectionCard>
          </div>

          <aside className="space-y-4 lg:col-span-4">
            <div className="sticky top-[calc(var(--header-h)+1.5rem)] space-y-4">
              <SectionCard title="Order summary" surface="glass">
                <div className="mb-4 space-y-1.5">
                  <label htmlFor="basket-job" className="block text-caption font-strong text-fg">
                    Job name <span className="font-text text-muted">(optional)</span>
                  </label>
                  <input
                    id="basket-job"
                    value={job}
                    onChange={(e) => setJob(e.target.value)}
                    placeholder="e.g. Flat 14, first fix"
                    className={inputClass}
                  />
                </div>

                <dl className="space-y-2.5 border-t border-border pt-4 text-body">
                  <div className="flex justify-between">
                    <dt className="text-muted">Subtotal Excl. VAT</dt>
                    <dd className="font-strong text-fg"><NumberCounter value={quote?.subtotal ?? '0.00'} format={formatMoney} durationMs={400} /></dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted">VAT (20%)</dt>
                    <dd className="font-strong text-fg"><NumberCounter value={quote?.vat ?? '0.00'} format={formatMoney} durationMs={400} /></dd>
                  </div>
                  <div className="flex justify-between border-t border-border pt-3 text-h4">
                    <dt className="text-fg">Goods total Incl. VAT</dt>
                    <dd className="text-fg"><NumberCounter value={quote?.total ?? '0.00'} format={formatMoney} durationMs={450} /></dd>
                  </div>
                </dl>

                <Link href="/checkout" className={buttonClass({ variant: 'yellow', block: true, className: 'mt-5' })}>
                  Proceed to checkout
                  <ArrowForwardIcon />
                </Link>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button type="button" onClick={handleSave} className={buttonClass({ variant: 'outline', size: 'sm' })}>
                    <IconSwap icon={savedFlash ? CheckIcon : SaveIcon} iconKey={savedFlash ? 'saved' : 'save'} />
                    {savedFlash ? 'Saved' : 'Save list'}
                  </button>
                  <button type="button" onClick={() => window.print()} className={buttonClass({ variant: 'outline', size: 'sm' })}>
                    <PrintIcon />
                    Print
                  </button>
                </div>

                <div className="mt-3 border-t border-border pt-3">
                  {confirmClear ? (
                    <div className="space-y-2 rounded-xl bg-panel p-3 text-caption">
                      <p className="font-strong text-fg">Remove the job name and all items?</p>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            clear();
                            setConfirmClear(false);
                          }}
                          className={buttonClass({ variant: 'dark', size: 'sm', className: 'flex-1' })}
                        >
                          Clear basket
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmClear(false)}
                          className={buttonClass({ variant: 'outline', size: 'sm', className: 'flex-1' })}
                        >
                          Keep items
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmClear(true)}
                      className="text-caption font-strong text-muted underline underline-offset-4 hover:text-danger"
                    >
                      Clear basket
                    </button>
                  )}
                </div>
              </SectionCard>

              <div className="rounded-2xl border border-border bg-panel p-5">
                <h2 className="font-sans text-h5 text-fg">Buying for your business?</h2>
                <p className="mt-1 text-caption text-muted">Apply for an approved Trade account for tiered pricing, PO references and 30-day terms.</p>
                <Link href="/trade/apply" className="mt-3 inline-flex min-h-10 items-center text-caption font-strong text-fg underline underline-offset-4">
                  Apply for trade account
                </Link>
              </div>
            </div>
          </aside>
        </div>
      )}

      <section className="mt-12 space-y-4">
        <h2 className="text-h2 text-fg">Complete your project</h2>
        <ProductGrid products={recs} className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4" />
      </section>
    </PageContainer>
  );
}
