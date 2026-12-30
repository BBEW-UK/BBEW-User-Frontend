'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

import { ArrowBackIcon, ShoppingCartIcon } from '@/components/icons';
import { DataTable } from '@/components/shop/DataTable';
import { PageHeader, PreviewBanner, SectionCard } from '@/components/shop/PageShell';
import { StatusBadge } from '@/components/shop/StatusBadge';
import { Badge } from '@/components/ui/Badge';
import { buttonClass } from '@/components/ui/button';
import { formatDate, formatMoney } from '@/lib/format';
import { useResource } from '@/lib/hooks/useResource';
import { tradeService } from '@/lib/services/trade';
import { useShop } from '@/lib/shop/ShopProvider';

/** Screen 083: Trade order listing. */
export function TradeOrdersListView() {
  const { data: orders } = useResource(() => tradeService.listOrders(), []);

  return (
    <div className="space-y-6">
      <PageHeader title="Trade Orders" subtitle="Track site deliveries, PO numbers and project references." />
      <PreviewBanner />
      <DataTable
        headers={[
          { key: 'id', label: 'Order' },
          { key: 'po', label: 'PO / Site' },
          { key: 'date', label: 'Date' },
          { key: 'order', label: 'Order' },
          { key: 'payment', label: 'Payment' },
          { key: 'total', label: 'Total Incl. VAT', align: 'right' },
          { key: 'action', label: '', align: 'right' },
        ]}
        rows={orders ?? []}
        renderRow={(o) => (
          <tr key={o.id}>
            <td className="px-4 py-3.5 font-mono text-caption font-strong text-fg">{o.id}</td>
            <td className="px-4 py-3.5"><p className="font-strong text-fg">{o.poRef}</p><p className="text-meta text-muted">{o.siteName}</p></td>
            <td className="px-4 py-3.5 text-muted">{formatDate(o.date)}</td>
            <td className="px-4 py-3.5"><StatusBadge status={o.orderStatus} /></td>
            <td className="px-4 py-3.5"><StatusBadge status={o.paymentStatus} /></td>
            <td className="px-4 py-3.5 text-right font-strong">{formatMoney(o.totalIncVat)}</td>
            <td className="px-4 py-3.5 text-right">
              <Link href={`/trade/orders/view?id=${o.id}`} className={buttonClass({ variant: 'outline', size: 'sm' })}>Details</Link>
            </td>
          </tr>
        )}
      />
    </div>
  );
}

/** Screens 084 & 085: Trade order details & reorder preview. */
export function TradeOrderDetailView() {
  const params = useSearchParams();
  const id = params.get('id') || 'ORD-2026-8790';
  const { data: order } = useResource(() => tradeService.getOrder(id), [id]);
  const { addMany } = useShop();
  if (!order) return null;

  return (
    <div className="space-y-6">
      <Link href="/trade/orders" className="inline-flex min-h-10 items-center gap-2 text-body font-strong text-muted hover:text-fg">
        <ArrowBackIcon className="size-4" /> Back to trade orders
      </Link>
      <PageHeader
        title={`Trade Order ${order.id}`}
        subtitle={`PO: ${order.poRef} · ${order.projectRef} · Site: ${order.siteName}`}
        actions={
          <button
            type="button"
            onClick={() => addMany(order.items.map((i) => ({ productId: i.productId, variant: i.variant, qty: i.qty })))}
            className={buttonClass({ variant: 'yellow', size: 'sm' })}
          >
            <ShoppingCartIcon /> Repeat trade order (085)
          </button>
        }
      />
      <div className="flex flex-wrap gap-2">
        <StatusBadge status={order.orderStatus} prefix="Order" />
        <StatusBadge status={order.paymentStatus} prefix="Payment" />
        <StatusBadge status={order.fulfilmentStatus} prefix="Fulfilment" />
      </div>
      <SectionCard title="Line items" bodyClassName="p-0">
        <DataTable
          className="rounded-none border-0"
          headers={[
            { key: 'sku', label: 'SKU' },
            { key: 'name', label: 'Product' },
            { key: 'qty', label: 'Qty', align: 'right' },
            { key: 'unit', label: 'Trade Excl. VAT', align: 'right' },
            { key: 'total', label: 'Line Incl. VAT', align: 'right' },
          ]}
          rows={order.items}
          renderRow={(i) => (
            <tr key={i.sku}>
              <td className="px-4 py-3.5 font-mono text-caption text-muted">{i.sku}</td>
              <td className="px-4 py-3.5 font-strong text-fg">{i.name} ({i.variantLabel})</td>
              <td className="px-4 py-3.5 text-right">{i.qty}</td>
              <td className="px-4 py-3.5 text-right">{formatMoney(i.unitExcVat)}</td>
              <td className="px-4 py-3.5 text-right font-strong">{formatMoney(i.lineIncVat)}</td>
            </tr>
          )}
        />
      </SectionCard>
    </div>
  );
}

/** Screens 086–088: My trade pricing, eligible trade discounts & quantity pricing tiers. */
export function TradePricingView() {
  const { data: items } = useResource(() => tradeService.listPricing(), []);
  const { data: discounts } = useResource(() => tradeService.listDiscounts(), []);
  const { data: tiers } = useResource(() => tradeService.listQuantityTiers(), []);

  return (
    <div className="space-y-8">
      <PageHeader
        badge={<Badge tone="primary">Tier 2 Trade Pricing</Badge>}
        title="My Trade Pricing"
        subtitle="Account-specific pricing, eligible promotional rebates and bulk quantity breaks."
      />
      <PreviewBanner />

      <SectionCard title="Contract & tier prices (screen 086)" bodyClassName="p-0">
        <DataTable
          className="rounded-none border-0"
          headers={[
            { key: 'sku', label: 'SKU' },
            { key: 'name', label: 'Product' },
            { key: 'list', label: 'List Excl. VAT', align: 'right' },
            { key: 'trade', label: 'Trade Excl. VAT', align: 'right' },
            { key: 'inc', label: 'Trade Incl. VAT', align: 'right' },
            { key: 'save', label: 'Saving', align: 'right' },
          ]}
          rows={items ?? []}
          renderRow={(p) => (
            <tr key={p.sku}>
              <td className="px-4 py-3.5 font-mono text-caption text-muted">{p.sku}</td>
              <td className="px-4 py-3.5 font-strong text-fg">{p.name}</td>
              <td className="px-4 py-3.5 text-right text-muted line-through">{formatMoney(p.listExcVat)}</td>
              <td className="px-4 py-3.5 text-right font-strong text-fg">{formatMoney(p.tradeExcVat)}</td>
              <td className="px-4 py-3.5 text-right text-muted">{formatMoney(p.tradeIncVat)}</td>
              <td className="px-4 py-3.5 text-right"><Badge tone="success">{p.savingPct}</Badge></td>
            </tr>
          )}
        />
      </SectionCard>

      <section className="space-y-4">
        <h2 className="text-h2 text-fg">Eligible trade discounts (087)</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {(discounts ?? []).map((d) => (
            <SectionCard key={d.id} title={d.title} description={d.scope}>
              <p className="font-title text-h3 text-fg">{d.discount}</p>
              <p className="mt-2 text-caption text-muted">{d.eligibility} · Valid: {d.validUntil}</p>
            </SectionCard>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-h2 text-fg">Quantity pricing tiers (088)</h2>
        <div className="grid gap-4 lg:grid-cols-3">
          {(tiers ?? []).map((group) => (
            <SectionCard key={group.sku} title={group.name} description={group.sku} bodyClassName="p-0">
              <ul className="divide-y divide-border text-body">
                {group.tiers.map((t) => (
                  <li key={t.range} className="flex items-center justify-between gap-2 px-5 py-3">
                    <div>
                      <p className="font-strong text-fg">{t.range}</p>
                      <p className="text-meta text-muted">{t.note}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-strong text-fg">{formatMoney(t.excVat)}</p>
                      <p className="text-meta text-muted">Excl. VAT</p>
                    </div>
                  </li>
                ))}
              </ul>
            </SectionCard>
          ))}
        </div>
      </section>
    </div>
  );
}
