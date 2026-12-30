'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

import { StatusBadge } from '@/components/shop/StatusBadge';
import { buttonClass } from '@/components/ui/button';
import { IS_MOCK } from '@/lib/config';
import { formatDate, formatMoney } from '@/lib/format';
import { useResource } from '@/lib/hooks/useResource';
import { accountService } from '@/lib/services/account';

import { AccountHeader, ItemThumb, Panel, Row, StatGrid, panelLinkClass, quietLinkClass } from './ui';

const ACTIVE_ORDER = new Set(['PENDING', 'PROCESSING', 'DISPATCHED']);
const OPEN_QUOTE = new Set(['DRAFT', 'SUBMITTED', 'RECEIVED']);

/**
 * Screens 021 (Customer dashboard) and 022 (New customer, nothing yet). The empty
 * dashboard shows when the account has no orders, quotations or saved baskets; in mock
 * mode `?state=new` previews it.
 */
export function AccountDashboardView() {
  const params = useSearchParams();
  const previewNew = IS_MOCK && params.get('state') === 'new';
  const { data: orders } = useResource(() => accountService.listOrders(), []);
  const { data: quotes } = useResource(() => accountService.listQuotations(), []);
  const { data: baskets } = useResource(() => accountService.listSavedBaskets(), []);
  const { data: profile } = useResource(() => accountService.getProfile(), []);

  const loaded = orders !== undefined && quotes !== undefined && baskets !== undefined;
  const isNew = previewNew || (loaded && !orders?.length && !quotes?.length && !baskets?.length);
  const list = (items) => (previewNew ? [] : items);
  const count = (items, test) => (items === undefined ? undefined : previewNew ? 0 : test ? items.filter(test).length : items.length);

  const stats = [
    { id: 'orders', label: 'Total Orders (Last 12 Months)', value: count(orders), href: isNew ? undefined : '/account/orders' },
    { id: 'active', label: 'Active Orders (Current)', value: count(orders, (o) => ACTIVE_ORDER.has(o.orderStatus)), href: isNew ? undefined : '/account/orders' },
    { id: 'quotes', label: 'Open Quotation Requests', value: count(quotes, (q) => OPEN_QUOTE.has(q.status)) },
    { id: 'baskets', label: 'Saved Baskets', value: count(baskets) },
  ];

  if (isNew) {
    return (
      <div className="space-y-6">
        <AccountHeader
          title={previewNew ? 'Welcome to BBEW, Clara' : `Welcome to BBEW${profile?.firstName ? `, ${profile.firstName}` : ''}`}
          subtitle="Your Personal Account is ready. Place your first UK electrical order or save products for later."
        />
        <StatGrid label="Account summary" items={stats} />
        <section className="animate-appear space-y-3 rounded-lg border border-border bg-surface px-5 py-10 text-center sm:p-10">
          <h2 className="text-h3 text-fg">No orders placed yet</h2>
          <p className="mx-auto max-w-md text-body font-text text-pretty text-muted">
            Once you complete your first purchase, your order history, VAT receipts and live UK courier tracking will appear here.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/products" className={buttonClass({ variant: 'yellow' })}>
              Browse Products
            </Link>
            <Link href="/quick-order" className={buttonClass({ variant: 'outline' })}>
              Open Quick Order
            </Link>
          </div>
        </section>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Panel title="Quotation Requests">
            <p className="text-caption font-text text-muted">
              You have no quotation requests. Quotations are request-only and reviewed by our UK sales team.
            </p>
            <Link href="/account/quotations/new" className={buttonClass({ variant: 'outline', size: 'sm' })}>
              Request a Quotation
            </Link>
          </Panel>
          <Panel title="Saved Baskets">
            <p className="text-caption font-text text-muted">Save any basket during checkout prep to reuse parts lists across projects.</p>
            <Link href="/bulk-order" className={buttonClass({ variant: 'outline', size: 'sm' })}>
              Start Bulk Order
            </Link>
          </Panel>
        </div>
      </div>
    );
  }

  const recentOrders = list(orders ?? []).slice(0, 3);
  const activeOrder = list(orders ?? []).find((o) => o.orderStatus === 'DISPATCHED');
  const recentQuotes = list(quotes ?? []).slice(0, 2);

  return (
    <div className="space-y-6">
      <AccountHeader
        title="Account Overview"
        subtitle={`Welcome back${profile?.firstName ? `, ${profile.firstName}` : ''}. Your orders, quotations and saved baskets at a glance.`}
        actions={
          <>
            <Link href="/products" className={buttonClass({ variant: 'yellow', size: 'sm' })}>
              Browse Products
            </Link>
            <Link href="/quick-order" className={buttonClass({ variant: 'outline', size: 'sm' })}>
              Quick Order
            </Link>
            <Link href="/bulk-order" className={buttonClass({ variant: 'outline', size: 'sm' })}>
              Bulk Order
            </Link>
          </>
        }
      />

      <StatGrid label="Account summary" items={stats} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Panel
          className="lg:col-span-8"
          title="Recent Orders"
          action={
            <Link href="/account/orders" className={panelLinkClass}>
              View All Orders
            </Link>
          }
        >
          <div className="relative overflow-x-auto">
            <table className="w-full text-left text-caption font-text">
              <thead className="border-b border-border text-meta font-strong uppercase text-muted">
                <tr>
                  <th scope="col" className="py-2.5 pr-4">Order</th>
                  <th scope="col" className="py-2.5 pr-4">Date</th>
                  <th scope="col" className="py-2.5 pr-4">Total Incl. VAT</th>
                  <th scope="col" className="py-2.5 pr-4">Payment</th>
                  <th scope="col" className="py-2.5 pr-4">Fulfilment</th>
                  <th scope="col" className="py-2.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {recentOrders.map((o) => (
                  <tr key={o.id}>
                    <td className="whitespace-nowrap py-3 pr-4 font-strong text-fg">{o.id}</td>
                    <td className="whitespace-nowrap py-3 pr-4 text-muted">{formatDate(o.date)}</td>
                    <td className="whitespace-nowrap py-3 pr-4 font-strong text-fg">{formatMoney(o.totalIncVat)}</td>
                    <td className="py-3 pr-4"><StatusBadge status={o.paymentStatus} /></td>
                    <td className="py-3 pr-4"><StatusBadge status={o.fulfilmentStatus} /></td>
                    <td className="whitespace-nowrap py-3 text-right">
                      <span className="inline-flex gap-3">
                        <Link href={`/account/orders/view?id=${o.id}`} className={panelLinkClass}>
                          View<span className="sr-only"> order {o.id}</span>
                        </Link>
                        <Link href="/account/reorder" className={quietLinkClass}>
                          Reorder<span className="sr-only"> from {o.id}</span>
                        </Link>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel className="lg:col-span-4" title="Active Delivery Timeline">
          {activeOrder ? (
            <>
              <p className="text-meta font-strong text-muted">
                {activeOrder.id} · {activeOrder.courier}
              </p>
              <dl className="space-y-3">
                {activeOrder.timeline
                  .filter((step) => step.done && step.date)
                  .map((step) => (
                    <Row key={step.label} label={step.label} tone="label">
                      {formatDate(step.date)}
                    </Row>
                  ))}
                <div className="flex justify-between gap-4 text-caption font-text">
                  <dt className="text-muted">Estimated Delivery</dt>
                  <dd className="font-strong text-fg">{formatDate(activeOrder.estimatedDelivery)}</dd>
                </div>
              </dl>
              <Link
                href={`/account/orders/tracking?id=${activeOrder.id}`}
                className={buttonClass({ variant: 'yellow', size: 'sm', block: true })}
              >
                Track Shipment
              </Link>
            </>
          ) : (
            <p className="text-caption font-text text-muted">No orders are on their way right now.</p>
          )}
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Panel
          className="lg:col-span-5"
          title="Recent Quotation Requests"
          description="Request-only quotations do not convert directly into orders."
        >
          <ul className="space-y-3">
            {recentQuotes.map((q) => (
              <li key={q.id}>
                <Link
                  href={`/account/quotations/view?id=${q.id}`}
                  className="pressable flex items-center justify-between gap-4 rounded-lg bg-panel p-4 text-caption font-text hover:bg-surface-hover"
                >
                  <span className="min-w-0">
                    <span className="block font-strong text-fg">{q.id}</span>
                    <span className="block text-balance text-muted">
                      {formatDate(q.createdAt)} · {q.itemCount} items
                    </span>
                  </span>
                  <StatusBadge status={q.status} variant="outline" className="shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel
          className="lg:col-span-7"
          title="Saved Baskets"
          action={
            <Link href="/account/support" className={panelLinkClass}>
              Need Support?
            </Link>
          }
        >
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {list(baskets ?? []).slice(0, 2).map((b) => (
              <li key={b.id} className="flex items-center gap-3 rounded-lg border border-border p-4">
                <ItemThumb productId={b.items?.[0]?.productId} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-meta font-strong text-fg">{b.name}</p>
                  <p className="text-meta font-strong text-muted">
                    {b.itemCount} items · {formatMoney(b.subtotalExcVat)} Excl. VAT
                  </p>
                </div>
                <Link href={`/account/saved-baskets/view?id=${b.id}`} className={buttonClass({ variant: 'dark', size: 'sm' })}>
                  Load<span className="sr-only"> {b.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
