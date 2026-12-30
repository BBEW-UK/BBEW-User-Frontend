'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

import { AddIcon, CheckIcon, SearchIcon, ShoppingCartIcon } from '@/components/icons';
import { Breadcrumbs, PageContainer, PageHeader, SectionCard, inputClass } from '@/components/shop/PageShell';
import { Price, VatLabel } from '@/components/shop/Price';
import { ProductArt } from '@/components/shop/ProductArt';
import { Badge } from '@/components/ui/Badge';
import { buttonClass } from '@/components/ui/button';
import { IconSwap } from '@/components/ui/IconSwap';
import { NumberCounter } from '@/components/ui/NumberCounter';
import { QtyStepper } from '@/components/ui/QtyStepper';
import { Select } from '@/components/ui/Select';
import { Tabs } from '@/components/ui/Tabs';
import { formatMoney } from '@/lib/format';
import { useBriefly } from '@/lib/hooks/useBriefly';
import { useShop } from '@/lib/shop/ShopProvider';
import { useQuote } from '@/lib/shop/useQuote';

/**
 * Bulk order matrix (bbew_bulk_order_desktop_1440px / mobile_390px).
 * Lets trade and retail buyers select variants and quantities in a fast table.
 */
export function BulkOrderView() {
  const { catalogue, addMany } = useShop();
  const products = useMemo(() => catalogue?.products ?? [], [catalogue]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [selectedVariant, setSelectedVariant] = useState({});
  const [quantities, setQuantities] = useState({});
  const [addedFlash, flashAdded] = useBriefly();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== 'all' && p.category.id !== category) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.variants.some((v) => v.sku.toLowerCase().includes(q))
      );
    });
  }, [products, query, category]);

  const activeLines = useMemo(() => {
    return Object.entries(quantities)
      .filter(([, qty]) => qty > 0)
      .map(([productId, qty]) => ({ productId, variant: selectedVariant[productId] ?? 0, qty }));
  }, [quantities, selectedVariant]);

  const { quote } = useQuote(activeLines);

  return (
    <PageContainer wide>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Bulk order' }]} />
      <PageHeader
        title="Bulk ordering. Simplified."
        subtitle="Set variants and quantities across multiple SKUs in one table, then send them all to your basket together."
        actions={
          <Link href="/quick-order" className={buttonClass({ variant: 'outline', size: 'sm' })}>
            Paste SKU list instead
          </Link>
        }
      />

      <SectionCard
        bodyClassName="p-0"
        title="Catalogue order sheet"
        description="Use category filters or search by SKU and product name."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative w-full sm:w-64">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search SKU or product…"
                aria-label="Search bulk order products"
                className={`${inputClass} pl-9`}
              />
            </div>
            <Tabs
              ariaLabel="Filter bulk order by category"
              variant="primary"
              role="group"
              value={category}
              onChange={setCategory}
              tabs={[{ id: 'all', name: 'All' }, ...(catalogue?.categories ?? [])].map((cat) => ({
                value: cat.id,
                label: cat.name,
              }))}
            />
          </div>
        }
      >
        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left text-body">
            <thead>
              <tr className="border-b border-border bg-panel">
                <th scope="col" className="px-5 py-3 text-caption font-strong uppercase tracking-wide text-muted">Product</th>
                <th scope="col" className="px-4 py-3 text-caption font-strong uppercase tracking-wide text-muted">Variant / SKU</th>
                <th scope="col" className="px-4 py-3 text-caption font-strong uppercase tracking-wide text-muted">Unit price</th>
                <th scope="col" className="px-4 py-3 text-caption font-strong uppercase tracking-wide text-muted">Status</th>
                <th scope="col" className="px-4 py-3 text-right text-caption font-strong uppercase tracking-wide text-muted">Quantity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((p) => {
                const vIdx = selectedVariant[p.id] ?? 0;
                const variant = p.variants[vIdx] ?? p.variants[0];
                const qty = quantities[p.id] ?? 0;
                return (
                  <tr key={p.id} className={qty > 0 ? 'bg-primary-soft/50' : ''}>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <ProductArt product={p} className="size-12 shrink-0 rounded-lg" />
                        <div className="min-w-0">
                          <Link href={`/products/${p.id}`} className="font-strong text-fg hover:underline">
                            {p.name}
                          </Link>
                          <p className="text-caption text-muted">{p.brand} · {p.category.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <Select
                        id={`bulk-var-${p.id}`}
                        aria-label={`Variant for ${p.name}`}
                        variant="toolbar"
                        className="min-w-44"
                        value={String(vIdx)}
                        onChange={(e) => setSelectedVariant((prev) => ({ ...prev, [p.id]: Number(e.target.value) }))}
                        options={p.variants.map((v) => ({ value: String(v.index), label: `${v.label} (${v.sku})` }))}
                      />
                    </td>
                    <td className="px-4 py-4">
                      <Price price={variant.price} className="font-strong text-fg" />
                      <p className="text-meta text-muted"><VatLabel /> · {variant.unitLabel}</p>
                    </td>
                    <td className="px-4 py-4">
                      <Badge tone="success">In stock</Badge>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-end gap-2">
                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => setQuantities((prev) => ({ ...prev, [p.id]: 1 }))}
                            className={buttonClass({ variant: 'outline', size: 'sm' })}
                          >
                            <AddIcon />
                            Select
                          </button>
                        ) : (
                          <QtyStepper
                            value={qty}
                            min={0}
                            label={`Quantity for ${p.name}`}
                            onChange={(next) => setQuantities((prev) => ({ ...prev, [p.id]: next }))}
                          />
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Sticky summary bar */}
      <div className="sticky bottom-[calc(var(--bottom-nav-h)+1rem)] z-20 mt-6 flex flex-col gap-3 rounded-2xl border border-glass-border glass p-4 shadow-glass sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-h5 text-fg">
            {activeLines.length === 0
              ? 'No items selected yet'
              : `${quote?.items ?? 0} items across ${activeLines.length} SKUs`}
          </p>
          <p className="text-caption text-muted">
            {activeLines.length === 0 ? (
              'Select quantities above to build a bulk order.'
            ) : (
              <>
                Subtotal <NumberCounter value={quote?.subtotal ?? '0.00'} format={formatMoney} durationMs={400} /> Excl. VAT ·{' '}
                <NumberCounter value={quote?.total ?? '0.00'} format={formatMoney} durationMs={450} /> Incl. VAT
              </>
            )}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {activeLines.length > 0 ? (
            <button type="button" onClick={() => setQuantities({})} className={buttonClass({ variant: 'outline', size: 'sm' })}>
              Clear all
            </button>
          ) : null}
          <button
            type="button"
            disabled={activeLines.length === 0}
            onClick={() => {
              addMany(activeLines);
              flashAdded();
              setQuantities({});
            }}
            className={buttonClass({ variant: 'yellow', size: 'sm' })}
          >
            <IconSwap icon={addedFlash ? CheckIcon : ShoppingCartIcon} iconKey={addedFlash ? 'done' : 'cart'} />
            {addedFlash ? 'Added!' : 'Add selected to basket'}
          </button>
        </div>
      </div>
    </PageContainer>
  );
}
