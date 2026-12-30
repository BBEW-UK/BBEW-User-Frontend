'use client';

import Link from 'next/link';

import { AddIcon, CloseIcon, ShoppingCartIcon, ViewColumnIcon } from '@/components/icons';
import { Breadcrumbs, EmptyState, PageContainer, PageHeader, SectionCard } from '@/components/shop/PageShell';
import { Price, VatLabel } from '@/components/shop/Price';
import { ProductArt } from '@/components/shop/ProductArt';
import { ProductGrid } from '@/components/shop/ProductGrid';
import { Badge } from '@/components/ui/Badge';
import { buttonClass, iconButtonClass } from '@/components/ui/button';
import { Select } from '@/components/ui/Select';
import { useShop } from '@/lib/shop/ShopProvider';

/**
 * Product comparison page (bbew_product_comparison_desktop_1440px / mobile_390px).
 * Uses the live compare list from ShopProvider (up to 3 products side by side).
 */
export function CompareView() {
  const { catalogue, compare, maxCompare, addCompare, removeCompare, add } = useShop();
  const products = catalogue?.products ?? [];
  const selected = compare.map((id) => catalogue?.byId[id]).filter(Boolean);
  const available = products.filter((p) => !compare.includes(p.id));
  const specLabels = [...new Set(selected.flatMap((p) => p.spec.map(([k]) => k)))];
  const suggestions = available.slice(0, 4);

  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Products', href: '/products' }, { label: 'Compare' }]} />
      <PageHeader
        title="Find the perfect fit."
        subtitle="Compare specifications, variants and pricing side by side before adding items to your basket."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {selected.length < maxCompare && available.length > 0 ? (
              <div className="w-60">
                <Select
                  aria-label="Add a product to compare"
                  variant="toolbar"
                  value=""
                  options={[
                    { value: '', label: 'Add a product to compare…' },
                    ...available.map((p) => ({ value: p.id, label: p.name })),
                  ]}
                  onChange={(event) => event.target.value && addCompare(event.target.value)}
                />
              </div>
            ) : null}
            {selected.length > 0 ? (
              <button
                type="button"
                onClick={() => selected.forEach((p) => removeCompare(p.id))}
                className={buttonClass({ variant: 'outline', size: 'sm' })}
              >
                Clear comparison
              </button>
            ) : null}
          </div>
        }
      />

      {selected.length === 0 ? (
        <EmptyState
          icon={ViewColumnIcon}
          title="No products selected to compare"
          description="Choose up to three electrical products to compare their technical specs, codes and prices."
          action={
            <>
              <Link href="/products" className={buttonClass({ variant: 'dark' })}>
                Browse products
              </Link>
              {products.slice(0, 2).map((p) => (
                <button key={p.id} type="button" onClick={() => addCompare(p.id)} className={buttonClass({ variant: 'outline' })}>
                  <AddIcon />
                  Add {p.name}
                </button>
              ))}
            </>
          }
        />
      ) : (
        <SectionCard
          title={`Selected products (${selected.length} of ${maxCompare})`}
          description="Blank specifications are omitted so only supplied technical facts appear."
          bodyClassName="p-0"
        >
          <div className="relative overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-panel/60">
                  <th scope="col" className="w-48 px-5 py-4 text-caption font-strong uppercase tracking-wide text-muted">
                    Specification
                  </th>
                  {selected.map((p) => {
                    const first = p.variants[0];
                    return (
                      <th key={p.id} scope="col" className="px-5 py-5 align-top">
                        <div className="relative rounded-xl border border-border bg-surface p-3">
                          <button
                            type="button"
                            onClick={() => removeCompare(p.id)}
                            aria-label={`Remove ${p.name} from comparison`}
                            className={iconButtonClass({
                              variant: 'glass',
                              round: true,
                              className: 'absolute top-2 right-2 size-9 [&_svg]:size-4',
                            })}
                          >
                            <CloseIcon />
                          </button>
                          <Link href={`/products/${p.id}`} className="block">
                            <ProductArt product={p} className="mx-auto aspect-square max-w-36 rounded-lg" />
                            <p className="mt-3 text-caption font-strong text-muted">{p.brand}</p>
                            <p className="mt-0.5 text-h4 text-fg hover:underline">{p.name}</p>
                          </Link>
                          <div className="mt-2">
                            <Price price={first.price} className="text-h4 text-fg" />
                            <p className="text-meta font-text text-muted">
                              <VatLabel /> · {first.unitLabel}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => add(p.id, 0, 1)}
                            className={buttonClass({ variant: 'yellow', size: 'sm', block: true, className: 'mt-3' })}
                          >
                            <ShoppingCartIcon />
                            Add to basket
                          </button>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-body">
                <tr>
                  <th scope="row" className="px-5 py-3.5 font-strong text-muted">Category</th>
                  {selected.map((p) => (
                    <td key={p.id} className="px-5 py-3.5"><Badge>{p.category.name}</Badge></td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="px-5 py-3.5 font-strong text-muted">Product code</th>
                  {selected.map((p) => (
                    <td key={p.id} className="px-5 py-3.5 font-mono text-caption text-fg">{p.variants[0].sku}</td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="px-5 py-3.5 font-strong text-muted">Default option</th>
                  {selected.map((p) => (
                    <td key={p.id} className="px-5 py-3.5 text-fg">{p.variants[0].label}</td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="px-5 py-3.5 font-strong text-muted">Options available</th>
                  {selected.map((p) => (
                    <td key={p.id} className="px-5 py-3.5 text-fg">{p.variants.map((v) => v.label).join(', ')}</td>
                  ))}
                </tr>
                {specLabels.map((label) => (
                  <tr key={label}>
                    <th scope="row" className="px-5 py-3.5 font-strong text-muted">{label}</th>
                    {selected.map((p) => {
                      const pair = p.spec.find(([k]) => k === label);
                      return (
                        <td key={p.id} className="px-5 py-3.5 text-fg">
                          {pair ? pair[1] : <span className="text-muted">—</span>}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      )}

      {suggestions.length > 0 ? (
        <section className="mt-10 space-y-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-h2 text-fg">More possibilities</h2>
              <p className="mt-1 text-body text-muted">Add another product to compare alongside your current selection.</p>
            </div>
            <Link href="/products" className={buttonClass({ variant: 'outline', size: 'sm' })}>
              View all
            </Link>
          </div>
          <ProductGrid products={suggestions} className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4" />
        </section>
      ) : null}
    </PageContainer>
  );
}
