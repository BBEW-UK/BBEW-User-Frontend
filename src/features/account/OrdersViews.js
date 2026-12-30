'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLayoutEffect, useMemo, useState } from 'react';

import { PackageIcon, SearchIcon, ShoppingCartIcon } from '@/components/icons';
import { EmptyState, inputClass } from '@/components/shop/PageShell';
import { StatusBadge } from '@/components/shop/StatusBadge';
import { buttonClass } from '@/components/ui/button';
import { AnimatedSwap } from '@/components/ui/MotionPrimitives';
import { Select } from '@/components/ui/Select';
import { cn } from '@/lib/cn';
import { formatDate, formatDateTime, formatMoney, humanize } from '@/lib/format';
import { useResource } from '@/lib/hooks/useResource';
import { accountService } from '@/lib/services/account';
import { useShop } from '@/lib/shop/ShopProvider';
import { useQuote } from '@/lib/shop/useQuote';

import {
  AccountHeader,
  ActionPair,
  BackBar,
  FilterChips,
  FlowCard,
  ItemThumb,
  Notice,
  Panel,
  Row,
  panelLinkClass,
} from './ui';

/** One screen per status in the designs (023–029); here one page with filter pills. */
const STATUS_FILTERS = [
  { value: 'ALL', label: 'All', title: 'All Orders', subtitle: 'Search by order reference, SKU or product across all payment and fulfilment states.' },
  { value: 'PENDING', label: 'Pending', title: 'Pending Orders', subtitle: 'Orders awaiting payment confirmation or initial allocation before warehouse processing.' },
  { value: 'PROCESSING', label: 'Processing', title: 'Processing Orders', subtitle: 'Paid orders currently being picked and packed at our UK distribution hub.' },
  { value: 'DISPATCHED', label: 'Dispatched', title: 'Dispatched Orders', subtitle: 'Orders handed to our UK courier network with live tracking references.' },
  { value: 'DELIVERED', label: 'Delivered', title: 'Delivered Orders', subtitle: 'Completed UK deliveries with issued VAT invoices and reorder options.' },
  { value: 'CANCELLED', label: 'Cancelled', title: 'Cancelled Orders', subtitle: 'Orders cancelled prior to dispatch, with associated payment refund status.' },
  { value: 'RETURNED', label: 'Returned', title: 'Returned Orders', subtitle: 'Approved returns and refunded items following warehouse inspection.' },
];

const PAGE_SIZE = 6;

function productSummary(order) {
  const [first, ...rest] = order.items;
  if (!first) return '—';
  return `${first.name} (${first.sku})${rest.length ? ` +${rest.length} more` : ''}`;
}

function totalQty(order) {
  return order.items.reduce((sum, item) => sum + item.qty, 0);
}

/** Screens 023–029: orders, filtered by order status. */
export function OrdersListView() {
  const [status, setStatus] = useState('ALL');
  const [query, setQuery] = useState('');
  const [range, setRange] = useState('12m');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(0);
  const options = status === 'ALL' ? { query, range, sort } : {};
  const { data: orders } = useResource(() => accountService.listOrders(status, options), [status, query, range, sort]);
  const filter = STATUS_FILTERS.find((f) => f.value === status) ?? STATUS_FILTERS[0];

  // Reset paging when the route is hidden (Activity) or the filters change.
  useLayoutEffect(() => () => setPage(0), []);
  const choose = (setter) => (value) => {
    setter(value);
    setPage(0);
  };

  const all = orders ?? [];
  const pages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  const current = Math.min(page, pages - 1);
  const shown = all.slice(current * PAGE_SIZE, current * PAGE_SIZE + PAGE_SIZE);

  return (
    <div className="space-y-6">
      <AccountHeader
        title={filter.title}
        subtitle={filter.subtitle}
        actions={<FilterChips label="Filter orders by status" options={STATUS_FILTERS} value={status} onChange={choose(setStatus)} />}
      />

      {status === 'ALL' ? (
        <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-surface p-4">
          <label className="relative min-w-0 flex-1 basis-56">
            <span className="sr-only">Search orders</span>
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => choose(setQuery)(e.target.value)}
              placeholder="Search order reference, SKU or product…"
              className={cn(inputClass, 'pl-11')}
            />
          </label>
          <Select
            variant="toolbar"
            aria-label="Date range"
            value={range}
            onChange={(e) => choose(setRange)(e.target.value)}
            options={[
              { value: '12m', label: 'Last 12 Months' },
              { value: '30d', label: 'Last 30 Days' },
              { value: 'year', label: 'This Year' },
            ]}
          />
          <Select
            variant="toolbar"
            aria-label="Sort orders"
            value={sort}
            onChange={(e) => choose(setSort)(e.target.value)}
            options={[
              { value: 'newest', label: 'Newest First' },
              { value: 'total', label: 'Highest Total' },
            ]}
          />
        </div>
      ) : null}

      <AnimatedSwap swapKey={`${status}-${current}`}>
        {orders !== undefined && all.length === 0 ? (
          <EmptyState
            icon={PackageIcon}
            title="No orders found"
            description={status === 'ALL' ? 'Try another search or date range.' : 'Choose another status to see the rest of your orders.'}
          />
        ) : (
          <div className="space-y-3">
            {/* From md: the table. */}
            <div className="relative hidden overflow-x-auto rounded-lg border border-border bg-surface md:block">
              <table className="w-full text-left text-caption font-text">
                <thead className="border-b border-border bg-panel text-meta font-strong uppercase text-muted">
                  <tr>
                    <th scope="col" className="px-4 py-3">Order Reference</th>
                    <th scope="col" className="px-4 py-3">Date</th>
                    <th scope="col" className="px-4 py-3">Products</th>
                    <th scope="col" className="px-4 py-3">Qty</th>
                    <th scope="col" className="px-4 py-3">Total Incl. VAT</th>
                    <th scope="col" className="px-4 py-3">Payment</th>
                    <th scope="col" className="px-4 py-3">Fulfilment</th>
                    <th scope="col" className="px-4 py-3 text-right">View</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {shown.map((o) => (
                    <tr key={o.id}>
                      <td className="whitespace-nowrap px-4 py-3.5 font-strong text-fg">{o.id}</td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-muted">{formatDate(o.date)}</td>
                      <td className="px-4 py-3.5 text-fg">{productSummary(o)}</td>
                      <td className="px-4 py-3.5 text-fg">{totalQty(o)}</td>
                      <td className="whitespace-nowrap px-4 py-3.5 font-strong text-fg">{formatMoney(o.totalIncVat)}</td>
                      <td className="px-4 py-3.5"><StatusBadge status={o.paymentStatus} /></td>
                      <td className="px-4 py-3.5"><StatusBadge status={o.fulfilmentStatus} /></td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-right">
                        <Link href={`/account/orders/view?id=${o.id}`} className={panelLinkClass}>
                          View<span className="sr-only"> order {o.id}</span>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Phones: compact rows. */}
            <ul className="space-y-3 md:hidden">
              {shown.map((o) => (
                <li key={o.id} className="flex items-center justify-between gap-3 rounded-lg border border-border bg-surface p-4">
                  <div className="min-w-0 space-y-1">
                    <p className="text-meta font-strong text-fg">
                      {o.id} · {formatMoney(o.totalIncVat)} <span className="font-medium text-muted">Incl. VAT</span>
                    </p>
                    <p className="text-meta font-strong text-muted">
                      {formatDate(o.date)} · {humanize(o.paymentStatus)} · {humanize(o.fulfilmentStatus)}
                    </p>
                  </div>
                  <Link href={`/account/orders/view?id=${o.id}`} className={buttonClass({ variant: 'outline', size: 'sm' })}>
                    View<span className="sr-only"> order {o.id}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </AnimatedSwap>

      {all.length > 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-3 text-meta font-medium text-muted">
          <span>
            Showing {shown.length} of {all.length} orders · Page {current + 1} of {pages}
          </span>
          {pages > 1 ? (
            <div className="flex gap-2">
              {Array.from({ length: pages }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Page ${i + 1}`}
                  aria-current={i === current ? 'page' : undefined}
                  onClick={() => setPage(i)}
                  className={buttonClass({ variant: i === current ? 'selected' : 'outline', size: 'sm', className: 'min-w-11' })}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function OrderNotFound({ id }) {
  return (
    <div className="space-y-6">
      <BackBar href="/account/orders" label="All Orders" />
      <EmptyState icon={PackageIcon} title="Order not found" description={`We couldn’t find order ${id} on this account.`} />
    </div>
  );
}

/** Screen 030: Order details (?id=). */
export function OrderDetailView() {
  const params = useSearchParams();
  const id = params.get('id') || 'BBEW-2026-90412';
  const { addMany } = useShop();
  const { data: order } = useResource(() => accountService.getOrder(id), [id]);

  if (order === undefined) return <div className="h-64 animate-pulse rounded-lg bg-panel" />;
  if (!order) return <OrderNotFound id={id} />;

  const shipped = order.timeline.filter((step) => step.done && step.date);
  const canReturn = order.orderStatus === 'DELIVERED';

  return (
    <div className="space-y-6">
      <BackBar href="/account/orders" label="All Orders">
        <Link href="/account/invoices" className={buttonClass({ variant: 'outline', size: 'sm' })}>
          Download Issued Invoice
        </Link>
        <button
          type="button"
          onClick={() => addMany(order.items.map((i) => ({ productId: i.productId, variant: i.variant, qty: i.qty })))}
          className={buttonClass({ variant: 'yellow', size: 'sm' })}
        >
          <ShoppingCartIcon />
          Reorder Items
        </button>
      </BackBar>

      <AccountHeader
        align="start"
        eyebrow="Historical order record (read-only)"
        title={`Order ${order.id}`}
        subtitle={`Placed ${formatDateTime(order.date)} · Personal Account (VAT-inclusive)`}
        actions={
          <>
            <StatusBadge status={order.orderStatus} prefix="Order" variant="outline" />
            <StatusBadge status={order.paymentStatus} prefix="Payment" variant="outline" />
            <StatusBadge status={order.fulfilmentStatus} prefix="Fulfilment" variant="outline" />
          </>
        }
      />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <Panel title="Order Items (Historical Prices)">
            <ul className="divide-y divide-border">
              {order.items.map((item) => (
                <li key={item.sku} className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                  <div className="flex min-w-0 items-center gap-4">
                    <ItemThumb productId={item.productId} />
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-h5 text-fg">{item.name}</p>
                      <p className="text-meta font-strong text-muted">
                        SKU: {item.sku} · {item.variantLabel}
                      </p>
                      <p className="text-meta font-strong text-muted">
                        Qty: {item.qty} · Historical unit price: {formatMoney(item.unitExcVat)} Excl. VAT
                      </p>
                    </div>
                  </div>
                  <p className="text-right">
                    <span className="block text-h5 text-fg">{formatMoney(item.lineIncVat)}</span>
                    <span className="block text-meta font-strong text-muted">Incl. VAT</span>
                  </p>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Shipment Tracking">
            <p className="text-caption font-text text-muted">
              Courier: {order.courier}
              {order.trackingRef ? ` · Ref: ${order.trackingRef}` : ''}
            </p>
            {shipped.length ? (
              <dl className="space-y-2 border-t border-border pt-3">
                {shipped.map((step) => (
                  <Row key={step.label} label={step.label} tone="label">
                    {formatDate(step.date)}
                  </Row>
                ))}
              </dl>
            ) : null}
            <Link href={`/account/orders/tracking?id=${order.id}`} className={panelLinkClass}>
              Track Shipment
            </Link>
          </Panel>
        </div>

        <div className="space-y-6 lg:col-span-4">
          <Panel as="aside" title="Order Totals (GBP)">
            <dl className="space-y-2">
              <Row label="Items Excl. VAT">{formatMoney(order.subtotalExcVat)}</Row>
              <Row label="Delivery Excl. VAT">{formatMoney(order.deliveryExcVat)}</Row>
              <Row label="UK VAT (20%)">{formatMoney(order.vatAmount)}</Row>
              <Row label="Total Paid Incl. VAT" tone="total" divider>
                {formatMoney(order.totalIncVat)}
              </Row>
            </dl>
          </Panel>

          <Panel as="aside" title="Delivery Snapshot">
            <p className="text-caption font-text text-muted">
              <strong className="font-strong text-fg">Delivery:</strong> {order.shippingAddress.name}, {order.shippingAddress.line1},{' '}
              {order.shippingAddress.city} {order.shippingAddress.postcode}
            </p>
          </Panel>

          <Panel as="aside" title="Support & Eligible Requests">
            <p className="text-caption font-text text-pretty text-muted">
              {canReturn
                ? 'This order has been delivered. You can request a return for eligible items.'
                : 'Dispatched items cannot be edited or guaranteed for cancellation. You may request a return once delivered.'}
            </p>
            <div className="space-y-2">
              <Link href="/account/support" className={buttonClass({ variant: 'dark', size: 'sm', block: true })}>
                Contact Order Support
              </Link>
              <Link href="/account/returns/new" className={buttonClass({ variant: 'outline', size: 'sm', block: true })}>
                Request Return (When Eligible)
              </Link>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

/** Screen 031: Order tracking (?id=). */
export function OrderTrackingView() {
  const params = useSearchParams();
  const id = params.get('id') || 'BBEW-2026-90412';
  const { addMany } = useShop();
  const { data: order } = useResource(() => accountService.getOrder(id), [id]);

  if (order === undefined) return <div className="h-64 animate-pulse rounded-lg bg-panel" />;
  if (!order) return <OrderNotFound id={id} />;

  // Newest first: the events so far and the next expected one.
  const nextIndex = order.timeline.findIndex((step) => !step.done);
  const events = order.timeline
    .filter((step, i) => step.date && (step.done || i === nextIndex))
    .reverse();

  return (
    <div className="space-y-6">
      <BackBar href={`/account/orders/view?id=${order.id}`} label="Order Details">
        <button
          type="button"
          onClick={() => addMany(order.items.map((i) => ({ productId: i.productId, variant: i.variant, qty: i.qty })))}
          className={buttonClass({ variant: 'yellow', size: 'sm' })}
        >
          <ShoppingCartIcon />
          Reorder Items
        </button>
        <Link href="/account/support" className={buttonClass({ variant: 'outline', size: 'sm' })}>
          Contact Support
        </Link>
      </BackBar>

      <AccountHeader
        align="start"
        eyebrow="Live shipment tracking"
        title={`Tracking Order ${order.id}`}
        subtitle={`Placed ${formatDate(order.date)} · Courier: ${order.courier}${order.trackingRef ? ` · Tracking Ref: ${order.trackingRef}` : ''}`}
        actions={
          <>
            <StatusBadge status={order.paymentStatus} prefix="Payment" variant="outline" />
            <StatusBadge status={order.fulfilmentStatus} prefix="Fulfilment" variant="outline" />
          </>
        }
      />

      <Panel padding="lg" stack={5} title="Shipment Events">
        <ol className="space-y-4">
          {events.map((step, i) => (
            <li
              key={step.label}
              className={cn(
                'flex flex-wrap items-center justify-between gap-2 rounded-lg border p-4',
                i === 0 ? 'border-primary bg-primary-soft' : 'border-border bg-panel',
              )}
            >
              <div className="min-w-0">
                <p className="text-h5 text-fg">
                  {step.label}
                  {!step.done ? <span className="text-muted"> (expected)</span> : null}
                </p>
                {step.note ? <p className="text-caption font-text text-muted">{step.note}</p> : null}
              </div>
              <span className={cn('text-meta', i === 0 ? 'font-strong text-fg' : 'font-medium text-muted')}>
                {formatDateTime(step.date)}
              </span>
            </li>
          ))}
        </ol>
      </Panel>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Panel className="lg:col-span-8" title="Items in This Shipment">
          <ul className="divide-y divide-border">
            {order.items.map((item) => (
              <li key={item.sku} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
                <div className="flex min-w-0 items-center gap-4">
                  <ItemThumb productId={item.productId} size="md" />
                  <div className="min-w-0">
                    <p className="text-h5 text-fg">{item.name}</p>
                    <p className="text-meta font-strong text-muted">
                      SKU: {item.sku} · {item.variantLabel} · Qty: {item.qty}
                    </p>
                  </div>
                </div>
                <p className="shrink-0 text-right">
                  <span className="block text-h5 text-fg">{formatMoney(item.lineIncVat)}</span>
                  <span className="block text-meta font-strong text-muted">Incl. VAT</span>
                </p>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel as="aside" className="lg:col-span-4" title="Delivery & Invoice">
          <p className="text-caption font-text text-muted">
            <strong className="font-strong text-fg">Delivery address:</strong> {order.shippingAddress.line1}, {order.shippingAddress.city}{' '}
            {order.shippingAddress.postcode}
          </p>
          <dl className="space-y-2">
            <Row label="Net Excl. VAT">{formatMoney(order.subtotalExcVat)}</Row>
            <Row label="Delivery Excl. VAT">{formatMoney(order.deliveryExcVat)}</Row>
            <Row label="VAT">{formatMoney(order.vatAmount)}</Row>
            <Row label="Total Incl. VAT" tone="total" divider>
              {formatMoney(order.totalIncVat)}
            </Row>
          </dl>
          <div className="space-y-2 pt-2">
            <Link href="/account/invoices" className={buttonClass({ variant: 'outline', size: 'sm', block: true })}>
              Download Issued Invoice
            </Link>
            <Link href="/account/returns/new" className={buttonClass({ variant: 'outline', size: 'sm', block: true })}>
              Request Return (Once Delivered)
            </Link>
          </div>
        </Panel>
      </div>
    </div>
  );
}

/** Screens 032 (select items to reorder) and 033 (confirm the transfer). */
export function ReorderView() {
  const router = useRouter();
  const { catalogue, addMany } = useShop();
  const { data: past } = useResource(() => accountService.listReorderLines(), []);
  const [step, setStep] = useState('select');
  const [picked, setPicked] = useState({}); // sku -> qty, or absent when not ticked
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState(false);

  // Back to the first step when the route is hidden (Activity).
  useLayoutEffect(
    () => () => {
      setStep('select');
      setError(false);
    },
    [],
  );

  const lines = useMemo(
    () =>
      (past ?? []).map((item) => ({
        ...item,
        available: Boolean(catalogue?.products?.some((p) => p.id === item.productId)),
      })),
    [past, catalogue],
  );
  // Every available line starts ticked at its previous quantity.
  const selection = touched ? picked : Object.fromEntries(lines.filter((l) => l.available).map((l) => [l.sku, l.qty]));
  const { quote } = useQuote(lines.map((l) => ({ productId: l.available ? l.productId : undefined, variant: l.variant, qty: selection[l.sku] ?? l.qty })));

  const chosen = lines.filter((l) => l.available && selection[l.sku]);
  const { quote: chosenQuote } = useQuote(chosen.map((l) => ({ productId: l.productId, variant: l.variant, qty: selection[l.sku] })));
  const excluded = lines.filter((l) => !l.available);

  const update = (next) => {
    setTouched(true);
    setPicked(next);
    setError(false);
  };
  const toggle = (sku, qty) => {
    const next = { ...selection };
    if (next[sku]) delete next[sku];
    else next[sku] = qty;
    update(next);
  };
  const setQty = (sku, value) => update({ ...selection, [sku]: Math.max(1, Math.trunc(Number(value) || 1)) });
  const selectAll = () => update(Object.fromEntries(lines.filter((l) => l.available).map((l) => [l.sku, selection[l.sku] ?? l.qty])));

  if (step === 'confirm') {
    return (
      <div className="space-y-6">
        <BackBar onClick={() => setStep('select')} label="Edit Selection" />
        <FlowCard>
          <div className="space-y-1">
            <StatusBadge status="COMPLETE" label="Validation complete" tone="success" />
            <h1 className="text-h2 text-fg">Confirm Transfer to Basket or Quick Order</h1>
            <p className="text-body font-text text-pretty text-muted">
              Reordering prepares your basket or Quick Order list without placing an order or taking payment. Existing basket items are
              preserved.
            </p>
          </div>
          <dl className="space-y-3 rounded-lg bg-panel p-5">
            {chosen.map((l, i) => (
              <div key={l.sku} className="flex justify-between gap-4 text-caption font-text">
                <dt className="font-medium text-fg">
                  {selection[l.sku]}× {l.name} ({l.sku})
                </dt>
                <dd className="font-strong text-fg">{chosenQuote?.lines[i] ? formatMoney(chosenQuote.lines[i].total.incVat) : '—'}</dd>
              </div>
            ))}
            {excluded.length ? (
              <Row label="Excluded unavailable SKUs" divider>
                {excluded.length} {excluded.length === 1 ? 'line' : 'lines'} ({excluded.map((l) => l.sku).join(', ')})
              </Row>
            ) : null}
            <Row label="Validated addition total (Incl. VAT)" tone="total" divider>
              {chosenQuote ? formatMoney(chosenQuote.total) : '—'}
            </Row>
          </dl>
          <ActionPair>
            <button
              type="button"
              onClick={() => {
                addMany(chosen.map((l) => ({ productId: l.productId, variant: l.variant, qty: selection[l.sku] })));
                router.push('/basket');
              }}
              className={buttonClass({ variant: 'yellow', block: true })}
            >
              <ShoppingCartIcon />
              Add to Shopping Basket
            </button>
            <Link href="/quick-order" className={buttonClass({ variant: 'outline', block: true })}>
              Transfer to Quick Order
            </Link>
          </ActionPair>
        </FlowCard>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <BackBar href="/account/orders" label="Back to Orders" />
      <AccountHeader
        title="Select Items to Reorder"
        subtitle="Review current UK stock availability and live pricing before transferring items to your Basket or Quick Order."
        actions={
          <button type="button" onClick={selectAll} className={buttonClass({ variant: 'outline', size: 'sm' })}>
            Select All Eligible
          </button>
        }
      />

      {error ? (
        <Notice tone="danger" role="alert">
          Please select at least one eligible in-stock product to continue.
        </Notice>
      ) : null}

      <ul className="animate-appear divide-y divide-border rounded-lg border border-border bg-surface">
        {lines.map((l, i) => {
          const unit = quote?.lines[i]?.unit.excVat;
          const changed = l.available && unit && unit !== l.unitExcVat;
          const ticked = Boolean(selection[l.sku]);
          return (
            <li
              key={l.sku}
              className={cn('flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6', !l.available && 'bg-panel')}
            >
              <label className={cn('flex min-w-0 items-center gap-4', l.available ? 'cursor-pointer' : 'cursor-not-allowed')}>
                <input
                  type="checkbox"
                  checked={ticked}
                  disabled={!l.available}
                  onChange={() => toggle(l.sku, l.qty)}
                  className="size-5 shrink-0 rounded-sm accent-ink"
                />
                <ItemThumb productId={l.productId} />
                <span className="min-w-0 space-y-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-h5 text-fg">{l.name}</span>
                    {!l.available ? (
                      <StatusBadge status="UNAVAILABLE" tone="danger" variant="outline" />
                    ) : changed ? (
                      <StatusBadge status="PRICE_CHANGED" />
                    ) : (
                      <StatusBadge status="IN_STOCK" />
                    )}
                  </span>
                  <span className="block text-meta font-strong text-muted">
                    SKU: {l.sku} · {l.variantLabel} ·{' '}
                    {!l.available
                      ? 'Cannot be added to basket'
                      : changed
                        ? `Historical: ${formatMoney(l.unitExcVat)} → Current: ${formatMoney(unit)} Excl. VAT`
                        : `Historical: ${formatMoney(l.unitExcVat)} each`}
                  </span>
                </span>
              </label>
              {l.available ? (
                <div className="flex items-center gap-6">
                  <label className="flex items-center gap-2">
                    <span className="text-meta font-strong text-muted">Qty:</span>
                    <input
                      type="number"
                      min={1}
                      inputMode="numeric"
                      value={selection[l.sku] ?? l.qty}
                      disabled={!ticked}
                      onChange={(e) => setQty(l.sku, e.target.value)}
                      aria-label={`Quantity of ${l.name}`}
                      className={cn(inputClass, 'w-20 px-2.5 text-center')}
                    />
                  </label>
                  <p className="text-right">
                    <span className="block text-h5 text-fg">{unit ? `${formatMoney(unit)} each` : '—'}</span>
                    <span className="block text-meta font-strong text-muted">Excl. VAT</span>
                  </p>
                </div>
              ) : (
                <span className="text-meta font-strong text-fg">Excluded</span>
              )}
            </li>
          );
        })}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-caption font-text text-muted">Existing items in your basket will be preserved; matching SKUs merge cleanly.</p>
        <button
          type="button"
          onClick={() => {
            if (!chosen.length) setError(true);
            else setStep('confirm');
          }}
          className={buttonClass({ variant: 'yellow' })}
        >
          Validate &amp; Review Transfer
        </button>
      </div>
    </div>
  );
}
