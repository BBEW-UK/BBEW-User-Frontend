'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

import {
  CancelIcon,
  CheckCircleIcon,
  CheckIcon,
  ContentPasteIcon,
  ShoppingCartIcon,
} from '@/components/icons';
import { Breadcrumbs, PageContainer, PageHeader, SectionCard, textareaClass } from '@/components/shop/PageShell';
import { Price, VatLabel } from '@/components/shop/Price';
import { Badge } from '@/components/ui/Badge';
import { buttonClass } from '@/components/ui/button';
import { IconSwap } from '@/components/ui/IconSwap';
import { NumberCounter } from '@/components/ui/NumberCounter';
import { useBriefly } from '@/lib/hooks/useBriefly';
import { formatMoney } from '@/lib/format';
import { parseQuickOrder, SAMPLE_QUICK_ORDER, skuIndex } from '@/lib/shop/quickOrder';
import { useShop } from '@/lib/shop/ShopProvider';
import { useQuote } from '@/lib/shop/useQuote';

/**
 * Dedicated Quick Order page (bbew_quick_order_desktop_1440px / mobile_390px).
 * Matches pasted SKU lists live and quotes matched rows via pricingService.
 */
export function QuickOrderView() {
  const { catalogue, addMany } = useShop();
  const [text, setText] = useState('');
  const [addedFlash, flashAdded] = useBriefly();
  const products = useMemo(() => catalogue?.products ?? [], [catalogue]);
  const index = useMemo(() => skuIndex(products), [products]);

  const rows = useMemo(() => parseQuickOrder(text, index), [text, index]);
  const matched = useMemo(() => rows.filter((r) => r.match), [rows]);
  const unknown = useMemo(() => rows.filter((r) => !r.match), [rows]);
  const quoteLines = useMemo(
    () => matched.map((r) => ({ productId: r.match.product.id, variant: r.match.variant.index, qty: r.qty })),
    [matched],
  );
  const { quote } = useQuote(quoteLines);

  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Quick order' }]} />
      <PageHeader
        title="Everything you need. Faster."
        subtitle="Paste a product code and quantity on each line. We validate every code live before adding items to your basket."
        actions={
          <Link href="/bulk-order" className={buttonClass({ variant: 'outline', size: 'sm' })}>
            Switch to bulk order table
          </Link>
        }
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <SectionCard
            title="Fast SKU entry"
            description="Accepted formats: FLX-10 3, flx10 x3, LKN-16, 20"
            actions={
              <button
                type="button"
                onClick={() => setText(`${SAMPLE_QUICK_ORDER}\nUNKNOWN-99 1`)}
                className={buttonClass({ variant: 'outline', size: 'sm' })}
              >
                <ContentPasteIcon />
                Try a sample list
              </button>
            }
          >
            <label htmlFor="qo-textarea" className="mb-2 block text-label text-fg">
              Product codes and quantities
            </label>
            <textarea
              id="qo-textarea"
              rows={8}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={'FLX-10 3\nCLP-8 x5\nLKN-20, 10'}
              className={`${textareaClass} font-mono`}
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-caption font-text text-muted">
                Matching ignores letter casing, spaces and hyphens.
              </p>
              {text ? (
                <button type="button" onClick={() => setText('')} className="text-caption font-strong text-muted underline underline-offset-4 hover:text-fg">
                  Clear list
                </button>
              ) : null}
            </div>
          </SectionCard>

          <SectionCard
            title="Live check"
            description={rows.length === 0 ? 'Paste product codes above to see matched items.' : `${matched.length} matched · ${unknown.length} unrecognised`}
          >
            {rows.length === 0 ? (
              <p className="py-6 text-center text-body font-text text-muted">
                No lines entered yet. Try loading the sample list to see instant validation.
              </p>
            ) : (
              <ul className="divide-y divide-border">
                {rows.map((row, idx) => (
                  <li key={`${row.line}-${idx}`} className="flex items-start justify-between gap-4 py-3">
                    <div className="flex min-w-0 items-start gap-3">
                      {row.match ? (
                        <CheckCircleIcon className="mt-0.5 size-5 shrink-0 text-success" />
                      ) : (
                        <CancelIcon className="mt-0.5 size-5 shrink-0 text-danger" />
                      )}
                      <div className="min-w-0">
                        <p className="text-body font-strong text-fg">
                          {row.match ? row.match.product.name : `Unrecognised code: ${row.code}`}
                        </p>
                        <p className="text-caption font-text text-muted">
                          {row.match
                            ? `${row.match.variant.label} · ${row.match.variant.sku} · Qty ${row.qty}`
                            : `Line: “${row.line}” — check the SKU or add it as a free-text item in your basket.`}
                        </p>
                      </div>
                    </div>
                    {row.match ? (
                      <div className="shrink-0 text-right">
                        <Price price={row.match.variant.price} className="text-body font-strong text-fg" />
                        <p className="text-meta font-text text-muted"><VatLabel /></p>
                      </div>
                    ) : (
                      <Badge tone="danger">Not found</Badge>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </SectionCard>
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-[calc(var(--header-h)+1.5rem)] space-y-4">
            <SectionCard title="Order summary" description="Totals come from the pricing service." surface="glass">
              <dl className="space-y-3 text-body">
                <div className="flex justify-between">
                  <dt className="text-muted">Matched SKUs</dt>
                  <dd className="font-strong text-fg">{matched.length}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Total quantity</dt>
                  <dd className="font-strong text-fg">{quote?.items ?? 0}</dd>
                </div>
                <div className="flex justify-between border-t border-border pt-3">
                  <dt className="text-muted">Subtotal Excl. VAT</dt>
                  <dd className="font-strong text-fg"><NumberCounter value={quote?.subtotal ?? '0.00'} format={formatMoney} durationMs={400} /></dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">VAT (20%)</dt>
                  <dd className="font-strong text-fg"><NumberCounter value={quote?.vat ?? '0.00'} format={formatMoney} durationMs={400} /></dd>
                </div>
                <div className="flex justify-between border-t border-border pt-3 text-h4">
                  <dt className="text-fg">Total Incl. VAT</dt>
                  <dd className="text-fg"><NumberCounter value={quote?.total ?? '0.00'} format={formatMoney} durationMs={450} /></dd>
                </div>
              </dl>

              <button
                type="button"
                disabled={matched.length === 0}
                onClick={() => {
                  addMany(quoteLines);
                  flashAdded();
                  setText('');
                }}
                className={buttonClass({ variant: 'yellow', block: true, className: 'mt-5' })}
              >
                <IconSwap icon={addedFlash ? CheckIcon : ShoppingCartIcon} iconKey={addedFlash ? 'done' : 'cart'} />
                {addedFlash ? 'Added to basket' : `Add ${matched.length > 0 ? `${quote?.items ?? matched.length} items ` : ''}to basket`}
              </button>

              <Link href="/basket" className={buttonClass({ variant: 'outline', block: true, className: 'mt-2' })}>
                Open full basket
              </Link>
            </SectionCard>

            <div className="rounded-2xl border border-border bg-panel p-5 text-body text-muted">
              <p className="font-strong text-fg">Need saved SKU lists?</p>
              <p className="mt-1 font-text">Save repeat van restocks and job lists inside your account for one-click loading.</p>
              <Link href="/account/quick-orders" className="mt-3 inline-flex min-h-10 items-center font-strong text-fg underline underline-offset-4">
                View saved quick orders
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </PageContainer>
  );
}
