'use client';

import Link from 'next/link';

import { ChartColumnIcon, TrendingUpIcon } from '@/components/icons';
import { DataTable } from '@/components/shop/DataTable';
import { PageHeader, PreviewBanner, SectionCard } from '@/components/shop/PageShell';
import { ProductCollectionView } from '@/components/shop/ProductCollectionView';
import { StatusBadge } from '@/components/shop/StatusBadge';
import { Badge } from '@/components/ui/Badge';
import { buttonClass } from '@/components/ui/button';
import { KpiGrid } from '@/components/ui/KpiCards';
import { ProgressBar, VerticalChartBar } from '@/components/ui/MotionPrimitives';
import { formatDate, formatMoney } from '@/lib/format';
import { useResource } from '@/lib/hooks/useResource';
import { tradeService } from '@/lib/services/trade';
import { useShop } from '@/lib/shop/ShopProvider';

/** Screen 081: Approved Trade Dashboard + trade_product_recommendations_{grid,list}_view. */
export function TradeDashboardView() {
  const { catalogue } = useShop();
  const { data: company } = useResource(() => tradeService.getCompany(), []);
  const { data: orders } = useResource(() => tradeService.listOrders(), []);
  const { data: analytics } = useResource(() => tradeService.getAnalytics(), []);
  const recs = (catalogue?.products ?? []).slice(0, 4);

  return (
    <div className="space-y-6">
      <PageHeader
        badge={
          <div className="flex flex-wrap gap-2">
            <StatusBadge status={company?.accountStatus ?? 'ACTIVE'} prefix="Account" />
            <StatusBadge status={company?.tradeStatus ?? 'APPROVED'} prefix="Trade" />
            <Badge tone="primary">{company?.tier ?? 'Tier 2 Trade'}</Badge>
          </div>
        }
        title="Approved Trade Overview"
        subtitle={company ? `${company.companyName} · ${company.paymentTerms} · VAT ${company.vatNumber}` : 'Business purchasing dashboard'}
        actions={
          <>
            <Link href="/bulk-order" className={buttonClass({ variant: 'yellow', size: 'sm' })}>Bulk order</Link>
            <Link href="/trade/quotations" className={buttonClass({ variant: 'outline', size: 'sm' })}>Request quote</Link>
          </>
        }
      />

      <PreviewBanner />

      <KpiGrid
        label="Trade account figures"
        data={analytics}
        cards={[
          { id: 'spend', label: 'Quarter spend Excl. VAT', value: (d) => d.spendThisQuarterExcVat, format: formatMoney, href: '/trade/analytics', tone: 'accent' },
          { id: 'orders', label: 'Trade orders placed', value: (d) => d.ordersPlaced, href: '/trade/orders' },
          { id: 'savings', label: 'Est. trade savings', value: (d) => d.estimatedSavingsExcVat, format: formatMoney, href: '/trade/pricing' },
          { id: 'quotes', label: 'Open project quotes', value: (d) => d.openQuotesCount, href: '/trade/quotations' },
        ]}
      />

      <SectionCard
        title="Recent trade orders"
        actions={<Link href="/trade/orders" className="text-caption font-strong text-fg underline underline-offset-4">View all trade orders</Link>}
        bodyClassName="p-0"
      >
        <DataTable
          className="rounded-none border-0"
          headers={[
            { key: 'id', label: 'Order' },
            { key: 'po', label: 'PO / Project' },
            { key: 'date', label: 'Date' },
            { key: 'status', label: 'Status' },
            { key: 'total', label: 'Total Incl. VAT', align: 'right' },
          ]}
          rows={orders ?? []}
          renderRow={(o) => (
            <tr key={o.id}>
              <td className="whitespace-nowrap px-4 py-3.5">
                <Link href={`/trade/orders/view?id=${o.id}`} className="font-mono text-caption font-strong text-fg hover:underline">{o.id}</Link>
              </td>
              <td className="px-4 py-3.5">
                <p className="font-strong text-fg">{o.poRef}</p>
                <p className="text-meta text-muted">{o.projectRef}</p>
              </td>
              <td className="whitespace-nowrap px-4 py-3.5 text-muted">{formatDate(o.date)}</td>
              <td className="whitespace-nowrap px-4 py-3.5"><StatusBadge status={o.orderStatus} /></td>
              <td className="whitespace-nowrap px-4 py-3.5 text-right font-strong">{formatMoney(o.totalIncVat)}</td>
            </tr>
          )}
        />
      </SectionCard>

      <ProductCollectionView
        title="Recommended trade stock"
        subtitle="Trade essentials with grid and list toggle (trade_product_recommendations)."
        products={recs}
      />
    </div>
  );
}

/** Screen 082: Trade purchasing analytics. */
export function TradeAnalyticsView() {
  const { data: analytics } = useResource(() => tradeService.getAnalytics(), []);
  if (!analytics) return null;
  const maxVal = Math.max(...analytics.monthlySpend.map((m) => m.value), 1);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Trade Purchasing Analytics"
        subtitle="Track monthly spend, category breakdown and estimated trade tier savings."
      />
      <PreviewBanner />

      <KpiGrid
        label="Quarterly metrics"
        data={analytics}
        cards={[
          { id: 'q-spend', label: 'Quarterly spend Excl. VAT', value: (d) => d.spendThisQuarterExcVat, format: formatMoney, tone: 'accent' },
          { id: 'q-save', label: 'Estimated savings Excl. VAT', value: (d) => d.estimatedSavingsExcVat, format: formatMoney },
          { id: 'q-orders', label: 'Orders placed', value: (d) => d.ordersPlaced },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <SectionCard className="lg:col-span-7" title="Monthly spend (Excl. VAT)" actions={<ChartColumnIcon className="size-4.5 text-muted" />}>
          <div className="grid grid-cols-6 items-end gap-3 pt-6">
            {analytics.monthlySpend.map((m) => {
              const pct = Math.max(12, Math.round((m.value / maxVal) * 100));
              return (
                <div key={m.month} className="flex flex-col items-center gap-2">
                  <span className="text-meta font-strong text-muted">£{m.value}</span>
                  <VerticalChartBar percent={pct} label={`${m.month}: £${m.value}`} />
                  <span className="text-caption font-strong text-fg">{m.month}</span>
                </div>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard className="lg:col-span-5" title="Spend by category" actions={<TrendingUpIcon className="size-4.5 text-muted" />}>
          <ul className="space-y-4">
            {analytics.topCategories.map((c) => (
              <li key={c.name} className="space-y-1.5">
                <div className="flex justify-between text-body">
                  <span className="font-strong text-fg">{c.name}</span>
                  <span className="text-muted">{formatMoney(c.totalExcVat)} ({c.share}%)</span>
                </div>
                <ProgressBar percent={c.share} tone="selected" ariaLabel={`${c.name}: ${c.share}%`} />
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>
    </div>
  );
}
