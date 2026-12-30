'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useId, useLayoutEffect, useState } from 'react';

import { RotateCcwIcon, UploadIcon } from '@/components/icons';
import { EmptyState, Field, inputClass, textareaClass } from '@/components/shop/PageShell';
import { StatusBadge } from '@/components/shop/StatusBadge';
import { buttonClass } from '@/components/ui/button';
import { AnimatedSwap } from '@/components/ui/MotionPrimitives';
import { Select } from '@/components/ui/Select';
import { cn } from '@/lib/cn';
import { formatDate, formatDateTime, formatMoney } from '@/lib/format';
import { useResource } from '@/lib/hooks/useResource';
import { accountService } from '@/lib/services/account';
import { useShop } from '@/lib/shop/ShopProvider';

import { AccountHeader, BackBar, FactTiles, ItemThumb, Notice, Panel, panelLinkClass } from './ui';

const RETURN_STATUS = { REFUNDED: 'Inspected & approved', SUBMITTED: 'Awaiting parcel' };

/** Screen 055: Returns & refunds overview. */
export function ReturnsListView() {
  const { data: returns } = useResource(() => accountService.listReturns(), []);

  return (
    <div className="space-y-6">
      <AccountHeader
        title="Returns & Refunds"
        subtitle="Track return authorisations, physical inspection, verified refund payments and issued credit notes."
        actions={
          <>
            <Link href="/returns-policy" className={panelLinkClass}>
              Read UK Returns Policy
            </Link>
            <Link href="/account/returns/new" className={buttonClass({ variant: 'yellow', size: 'sm' })}>
              Start New Return
            </Link>
          </>
        }
      />

      <Notice tone="plain">
        <p className="text-muted">
          <strong className="font-strong text-fg">How returns work:</strong> Physical return, inspection approval, refund payment and credit note
          issuance are separate stages. Submitting a request does not trigger an automatic refund or restock.
        </p>
      </Notice>

      {returns !== undefined && returns.length === 0 ? (
        <EmptyState icon={RotateCcwIcon} title="No return requests" description="Returns you request for delivered orders will appear here." />
      ) : (
        <div className="relative overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full border-collapse text-left text-caption font-text">
            <thead className="border-b border-border bg-panel text-meta font-strong uppercase tracking-wider text-muted">
              <tr>
                <th scope="col" className="px-5 py-3.5">Request Ref</th>
                <th scope="col" className="px-4 py-3.5">Order</th>
                <th scope="col" className="px-4 py-3.5">Date</th>
                <th scope="col" className="px-4 py-3.5">Return Status</th>
                <th scope="col" className="px-4 py-3.5 text-right">Requested Amount (Incl. VAT)</th>
                <th scope="col" className="px-4 py-3.5">Verified Refund Status</th>
                <th scope="col" className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {(returns ?? []).map((r) => {
                const refunded = r.status === 'REFUNDED';
                return (
                  <tr key={r.id} className="hover:bg-panel">
                    <td className="whitespace-nowrap px-5 py-4 font-strong text-fg">{r.id}</td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <Link href={`/account/orders/view?id=${r.orderId}`} className={panelLinkClass}>
                        {r.orderId}
                      </Link>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-muted">{formatDate(r.createdAt)}</td>
                    <td className="px-4 py-4">
                      <StatusBadge status={r.status} label={RETURN_STATUS[r.status]} tone={refunded ? 'success' : 'active'} variant="outline" />
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-right font-strong text-fg">{formatMoney(r.refundIncVat)}</td>
                    <td className={cn('px-4 py-4', refunded ? 'font-strong text-success' : 'text-muted')}>
                      {refunded ? `Refunded (${formatMoney(r.refundIncVat)})${r.creditNoteId ? ` · ${r.creditNoteId}` : ''}` : 'Pending physical inspection'}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-right">
                      <span className="inline-flex gap-2">
                        <Link href={`/account/returns/view?id=${r.id}`} className={buttonClass({ variant: 'yellow', size: 'sm' })}>
                          Details<span className="sr-only"> {r.id}</span>
                        </Link>
                        {r.creditNoteId ? (
                          <Link href={`/account/invoices/view?id=${r.creditNoteId}&type=credit`} className={buttonClass({ variant: 'outline', size: 'sm' })}>
                            Credit Note<span className="sr-only"> {r.creditNoteId}</span>
                          </Link>
                        ) : (
                          <Link href={`/account/returns/view?id=${r.id}&view=timeline`} className={buttonClass({ variant: 'outline', size: 'sm' })}>
                            Timeline<span className="sr-only"> {r.id}</span>
                          </Link>
                        )}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const REASONS = [
  { value: 'faulty', label: 'Faulty / Damaged on Arrival (photo evidence required)', short: 'Faulty / Damaged on Arrival', evidence: true },
  { value: 'incorrect', label: 'Incorrect Item Supplied (photo evidence required)', short: 'Incorrect Item Supplied', evidence: true },
  { value: 'unwanted', label: 'No Longer Required — Unopened Original Packaging', short: 'No Longer Required (Unopened)' },
  { value: 'discrepancy', label: 'Packaging Tampered / Order Discrepancy', short: 'Packaging Tampered / Order Discrepancy' },
];

/** The last day of the 30-day return window, from the order date (date arithmetic only, no clock). */
function returnWindowEnd(iso) {
  const end = new Date(iso);
  end.setUTCDate(end.getUTCDate() + 30);
  return end.toISOString();
}

/** Screens 056–058: return wizard (order and items, reason and evidence, review and submit). */
export function NewReturnView() {
  const router = useRouter();
  const { flash } = useShop();
  const fileId = useId();
  const { data: orders } = useResource(() => accountService.listOrders('DELIVERED'), []);
  const [step, setStep] = useState(1);
  const [orderId, setOrderId] = useState(null);
  const [picked, setPicked] = useState({}); // sku -> qty
  const [reason, setReason] = useState('faulty');
  const [notes, setNotes] = useState('');
  const [file, setFile] = useState(null);
  const [ack, setAck] = useState(false);
  const [error, setError] = useState(null);

  useLayoutEffect(
    () => () => {
      setStep(1);
      setError(null);
    },
    [],
  );

  const order = (orders ?? []).find((o) => o.id === orderId) ?? orders?.[0];
  const chosen = (order?.items ?? []).filter((item) => picked[item.sku]);
  const reasonInfo = REASONS.find((r) => r.value === reason);
  const go = (next) => {
    setError(null);
    setStep(next);
  };

  if (orders !== undefined && !order) {
    return (
      <div className="space-y-6">
        <BackBar href="/account/returns" label="Cancel Return" />
        <EmptyState icon={RotateCcwIcon} title="No orders eligible for return" description="Returns can be requested for delivered orders within 30 days." />
      </div>
    );
  }
  if (!order) return <div className="h-64 animate-pulse rounded-lg bg-panel" />;

  return (
    <AnimatedSwap swapKey={String(step)}>
      {step === 1 ? (
        <div className="mx-auto max-w-5xl space-y-6">
          <BackBar href="/account/returns" label="Cancel Return" />
          <AccountHeader
            eyebrow="Step 1 of 3 · Select order and eligible products"
            title="Start a Return Request"
            subtitle="Choose a delivered order within the 30-day UK return window and specify quantities up to the remaining eligible amount."
          />
          <div className="animate-appear flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-surface p-5">
            <div className="min-w-0 space-y-1">
              <label htmlFor="ret-order" className="block text-meta font-strong uppercase tracking-wider text-muted">
                Eligible delivered order
              </label>
              <Select
                id="ret-order"
                value={order.id}
                onChange={(e) => {
                  setOrderId(e.target.value);
                  setPicked({});
                }}
                options={orders.map((o) => ({
                  value: o.id,
                  label: `${o.id} · Delivered ${formatDate(o.timeline.findLast((s) => s.done)?.date || o.date)} · ${formatMoney(o.totalIncVat)} Incl. VAT`,
                }))}
              />
            </div>
            <p className="text-meta font-strong text-muted">
              Eligible until <strong className="text-fg">{formatDate(returnWindowEnd(order.date))}</strong> · Standard 30-day UK policy
            </p>
          </div>

          {error ? (
            <Notice tone="danger" role="alert">
              {error}
            </Notice>
          ) : null}

          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              if (!chosen.length) setError('Please select at least one item with a valid return quantity within the remaining eligible limit.');
              else go(2);
            }}
            className="animate-appear divide-y divide-border rounded-lg border border-border bg-surface"
          >
            {order.items.map((item) => {
              const ticked = Boolean(picked[item.sku]);
              return (
                <div key={item.sku} className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
                  <label className="flex min-w-0 flex-1 basis-64 cursor-pointer items-center gap-4">
                    <input
                      type="checkbox"
                      checked={ticked}
                      onChange={() =>
                        setPicked((p) => {
                          const next = { ...p };
                          if (next[item.sku]) delete next[item.sku];
                          else next[item.sku] = 1;
                          return next;
                        })
                      }
                      className="size-4 shrink-0 accent-ink"
                    />
                    <ItemThumb productId={item.productId} />
                    <span className="min-w-0">
                      <span className="block text-h5 text-fg">
                        {item.name} — {item.variantLabel}
                      </span>
                      <span className="block text-meta font-strong text-muted">
                        SKU: {item.sku} · Ordered: {item.qty} ·{' '}
                        <strong className="text-fg">
                          {item.qty} of {item.qty} remaining eligible
                        </strong>
                      </span>
                      <span className="mt-0.5 block text-meta font-strong text-muted">Unit price: {formatMoney(item.unitExcVat)} Excl. VAT</span>
                    </span>
                  </label>
                  <div className="flex items-center gap-3">
                    <label htmlFor={`ret-qty-${item.sku}`} className="text-meta font-strong text-muted">
                      Return Qty
                    </label>
                    <input
                      id={`ret-qty-${item.sku}`}
                      type="number"
                      min={1}
                      max={item.qty}
                      inputMode="numeric"
                      disabled={!ticked}
                      value={picked[item.sku] ?? 1}
                      onChange={(e) => setPicked((p) => ({ ...p, [item.sku]: Math.min(item.qty, Math.max(1, Math.trunc(Number(e.target.value) || 1))) }))}
                      className={cn(inputClass, 'w-20 px-3 text-center')}
                    />
                  </div>
                </div>
              );
            })}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-panel p-5 sm:p-6">
              <p className="text-caption font-text text-muted">Submitting a return request does not issue an automatic refund or restock items.</p>
              <button type="submit" className={buttonClass({ variant: 'yellow' })}>
                Continue to Reason &amp; Evidence
              </button>
            </div>
          </form>
        </div>
      ) : step === 2 ? (
        <div className="mx-auto max-w-prose space-y-6">
          <BackBar onClick={() => go(1)} label="Back to Items" />
          <AccountHeader
            eyebrow="Step 2 of 3 · Reason, notes and evidence"
            title="Return Reason & Supporting Evidence"
            subtitle={
              <>
                Returning{' '}
                {chosen.map((item, i) => (
                  <strong key={item.sku} className="font-strong text-fg">
                    {i ? ', ' : ''}
                    {picked[item.sku]} × {item.name} ({item.sku})
                  </strong>
                ))}{' '}
                from Order {order.id}.
              </>
            }
          />
          {error ? (
            <Notice tone="danger" role="alert">
              {error}
            </Notice>
          ) : null}
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              if (reasonInfo?.evidence && !file) setError('Please attach photo evidence when reporting a faulty, damaged or incorrect item.');
              else go(3);
            }}
            className="animate-appear space-y-6 rounded-lg border border-border bg-surface p-5 sm:p-8"
          >
            <Field id="ret-reason" label="Return Reason">
              <Select id="ret-reason" value={reason} onChange={(e) => setReason(e.target.value)} options={REASONS} />
            </Field>
            <Field id="ret-notes" label="Details for Returns Inspection Team">
              <textarea
                id="ret-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Describe the condition or fault…"
                className={textareaClass}
              />
            </Field>
            <div className="space-y-2">
              <p className="text-label text-fg">Evidence Upload (JPG, PNG or PDF · max 10 MB)</p>
              <div className="space-y-2 rounded-lg border-2 border-dashed border-border bg-panel p-6 text-center">
                <p className="text-caption font-medium text-fg">{file ? `Attached: ${file.name}` : 'No file attached yet'}</p>
                <p className="text-meta font-strong text-muted">Clear photos help our returns team verify condition faster.</p>
                <label htmlFor={fileId} className={buttonClass({ variant: 'outline', size: 'sm', className: 'cursor-pointer' })}>
                  <UploadIcon />
                  {file ? 'Replace File' : 'Choose File'}
                </label>
                <input
                  id={fileId}
                  type="file"
                  accept="image/jpeg,image/png,application/pdf"
                  className="sr-only"
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <button type="button" onClick={() => go(1)} className={buttonClass({ variant: 'outline' })}>
                Back
              </button>
              <button type="submit" className={buttonClass({ variant: 'yellow' })}>
                Continue to Review
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="mx-auto max-w-prose space-y-6">
          <BackBar onClick={() => go(2)} label="Back to Reason" />
          <AccountHeader
            eyebrow="Step 3 of 3 · Review and submit return request"
            title="Review Your Return Request"
            subtitle="Confirm the items, reason and evidence before submitting to BBEW Returns."
          />
          <div className="animate-appear space-y-5 rounded-lg border border-border bg-surface p-5 sm:p-6">
            <dl className="grid grid-cols-1 gap-4 border-b border-border pb-4 text-caption font-text sm:grid-cols-3">
              <div>
                <dt className="text-meta font-strong text-muted">Order Reference</dt>
                <dd className="font-strong text-fg">{order.id}</dd>
              </div>
              <div>
                <dt className="text-meta font-strong text-muted">Return Reason</dt>
                <dd className="font-strong text-fg">{reasonInfo?.short}</dd>
              </div>
              <div>
                <dt className="text-meta font-strong text-muted">Evidence Attached</dt>
                <dd className="truncate font-strong text-fg">{file?.name ?? 'None'}</dd>
              </div>
            </dl>
            <ul className="divide-y divide-border border-b border-border">
              {chosen.map((item) => (
                <li key={item.sku} className="flex items-center justify-between gap-4 py-4 first:pt-0">
                  <div className="flex min-w-0 items-center gap-4">
                    <ItemThumb productId={item.productId} size="md" />
                    <div className="min-w-0">
                      <p className="text-h5 text-fg">{item.name}</p>
                      <p className="text-meta font-strong text-muted">
                        SKU: {item.sku} · Return Qty: {picked[item.sku]} of {item.qty}
                      </p>
                    </div>
                  </div>
                  <p className="shrink-0 text-right">
                    <span className="block text-h5 text-fg">{formatMoney(item.unitExcVat)}</span>
                    <span className="block text-meta font-strong text-muted">each, Excl. VAT</span>
                  </p>
                </li>
              ))}
            </ul>
            <Notice title="Important notice">
              <p>
                Submitting this request generates a return authorisation only. No automatic refund, credit note or restock occurs until the
                parcel is physically received and inspected.
              </p>
            </Notice>
            {error ? (
              <Notice tone="danger" role="alert">
                {error}
              </Notice>
            ) : null}
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                if (!ack) {
                  setError('Please confirm that you understand refunds are issued only after physical inspection.');
                  return;
                }
                flash('Return request submitted. We’ll email your return authorisation.');
                router.push('/account/returns');
              }}
              className="space-y-4"
            >
              <label className="flex cursor-pointer items-start gap-3 text-caption font-text text-fg">
                <input type="checkbox" checked={ack} onChange={(e) => setAck(e.target.checked)} className="mt-0.5 size-4 shrink-0 accent-ink" />
                <span>
                  I confirm the items are accurate and understand that refund payment and credit note issuance depend on physical inspection under
                  the{' '}
                  <Link href="/returns-policy" className="underline underline-offset-4">
                    BBEW UK Returns Policy
                  </Link>
                  .
                </span>
              </label>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <button type="button" onClick={() => go(2)} className={buttonClass({ variant: 'outline' })}>
                  Back
                </button>
                <button type="submit" className={buttonClass({ variant: 'yellow' })}>
                  Submit Return Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AnimatedSwap>
  );
}

/** Screens 059 (return request details) and 060 (refund status timeline, `?view=timeline`). */
export function ReturnDetailView() {
  const params = useSearchParams();
  const id = params.get('id') || 'RET-2026-0041';
  const showTimeline = params.get('view') === 'timeline';
  const { data: ret } = useResource(() => accountService.getReturn(id), [id]);

  if (ret === undefined) return <div className="h-64 animate-pulse rounded-lg bg-panel" />;
  if (!ret) {
    return (
      <div className="space-y-6">
        <BackBar href="/account/returns" label="Back to Returns" />
        <EmptyState icon={RotateCcwIcon} title="Return request not found" description={`We couldn’t find ${id} on this account.`} />
      </div>
    );
  }

  const refunded = ret.status === 'REFUNDED';
  const creditHref = ret.creditNoteId ? `/account/invoices/view?id=${ret.creditNoteId}&type=credit` : null;
  const [requested, approved, received, refund] = ret.timeline;

  if (showTimeline) {
    return (
      <div className="mx-auto max-w-prose space-y-6">
        <BackBar href={`/account/returns/view?id=${ret.id}`} label="Back to Return Details">
          {creditHref ? (
            <Link href={creditHref} className={buttonClass({ variant: 'outline', size: 'sm' })}>
              View Credit Note
            </Link>
          ) : null}
        </BackBar>
        <div className="animate-appear flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-surface p-5 sm:p-6">
          <div className="min-w-0 space-y-0.5">
            <p className="text-meta font-strong uppercase tracking-wider text-muted">Verified refund amount</p>
            <h1 className="font-title text-h2 text-fg">{formatMoney(ret.refundIncVat)} Incl. VAT</h1>
            <p className="text-caption font-text text-muted">Returned to the original payment method · Order {ret.orderId}</p>
          </div>
          <StatusBadge
            status={ret.status}
            label={refunded ? 'Refund payment settled' : 'Refund pending inspection'}
            tone={refunded ? 'success' : 'active'}
            variant="outline"
          />
        </div>
        <Panel padding="lg" stack={6} title="Chronological Verification Stages">
          <ol className="space-y-6 border-l-2 border-border pl-6">
            {ret.timeline
              .map((stage, i) => ({ ...stage, n: i + 1 }))
              .reverse()
              .map((stage) => (
                <li key={stage.label} className="space-y-1">
                  <p className={cn('text-meta font-strong', stage.done ? 'text-success' : 'text-muted')}>
                    {stage.date ? `${formatDateTime(stage.date)} — ` : ''}Stage {stage.n}
                    {stage.done ? '' : ' (pending)'}
                  </p>
                  <p className="text-h5 text-fg">{stage.label}</p>
                  {stage.note ? <p className="text-caption font-text text-muted">{stage.note}</p> : null}
                </li>
              ))}
          </ol>
        </Panel>
      </div>
    );
  }

  const stageValue = (step, text) => (step?.done && step.date ? `${text} ${formatDate(step.date)}` : 'Pending');

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <BackBar href="/account/returns" label="Back to Returns">
        <StatusBadge status={ret.status} label={RETURN_STATUS[ret.status]} tone={refunded ? 'success' : 'active'} variant="outline" />
        <Link href={`/account/returns/view?id=${ret.id}&view=timeline`} className={buttonClass({ variant: 'outline', size: 'sm' })}>
          Refund Status Timeline
        </Link>
        <Link href="/account/support" className={buttonClass({ variant: 'outline', size: 'sm' })}>
          Support
        </Link>
      </BackBar>

      <h1 className="sr-only">Return {ret.id}</h1>
      <FactTiles
        items={[
          { label: '1. Physical Return', value: <span className={received?.done ? 'text-success' : ''}>{stageValue(received, 'Received')}</span> },
          { label: '2. Inspection Approval', value: <span className={approved?.done ? 'text-success' : ''}>{stageValue(approved, 'Approved')}</span> },
          { label: '3. Refund Payment', value: refund?.done ? formatMoney(ret.refundIncVat) : 'Pending' },
          {
            label: '4. Credit Note',
            value: creditHref ? (
              <Link href={creditHref} className="underline underline-offset-4">
                {ret.creditNoteId}
              </Link>
            ) : (
              'Not issued'
            ),
          },
        ]}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Panel className="lg:col-span-2" title={`Returned Items (Order ${ret.orderId})`}>
          <ul className="divide-y divide-border border-t border-border">
            {ret.items.map((item) => (
              <li key={item.sku} className="flex items-center gap-4 py-4 last:pb-0">
                <ItemThumb size="md" />
                <div className="min-w-0">
                  <p className="text-h5 text-fg">{item.name}</p>
                  <p className="text-meta font-strong text-muted">
                    SKU: {item.sku} · Returned Qty: {item.qty} · Reason: {item.reason}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex justify-between gap-4 border-t border-border pt-4">
            <span className="text-caption font-text text-muted">Requested on {formatDate(requested?.date ?? ret.createdAt)}</span>
            <p className="text-right">
              <span className="block text-h5 text-fg">{formatMoney(ret.refundIncVat)}</span>
              <span className="block whitespace-nowrap text-meta font-strong text-muted">
                {formatMoney(ret.refundExcVat)} Excl. VAT + {formatMoney(ret.refundVat)} VAT
              </span>
            </p>
          </div>
        </Panel>

        <Panel as="aside" stack={3} title="Return Instructions">
          <p className="text-caption font-text text-muted">
            Parcel logged under RMA <strong className="font-strong text-fg">{ret.id}</strong>. Bring it to the trade counter or use the
            returns label we emailed you.
          </p>
          <div className="flex flex-col gap-2 border-t border-border pt-3">
            {creditHref ? (
              <Link href={creditHref} className={buttonClass({ variant: 'outline', size: 'sm', block: true })}>
                View Credit Note {ret.creditNoteId}
              </Link>
            ) : null}
            <Link href={`/account/returns/view?id=${ret.id}&view=timeline`} className={buttonClass({ variant: 'dark', size: 'sm', block: true })}>
              View Refund Timeline
            </Link>
          </div>
        </Panel>
      </div>
    </div>
  );
}
