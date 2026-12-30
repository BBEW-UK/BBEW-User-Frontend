'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLayoutEffect, useState } from 'react';

import { CheckIcon, DownloadIcon, FileTextIcon, PrintIcon, SearchIcon } from '@/components/icons';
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

import { AccountHeader, BackBar, DocumentSheet, FlowCard, Notice, Panel, Row, panelLinkClass } from './ui';

const QUOTED = new Set(['RECEIVED', 'EXPIRED']);
const ACTION_LABEL = { DRAFT: 'Edit Draft', SUBMITTED: 'View Status', RECEIVED: 'View Quote', EXPIRED: 'View' };
const UK_POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

/** Screen 034: All quotations. */
export function QuotationsListView({ basePath = '/account/quotations', title = 'Quotation Requests' }) {
  const { data: quotes } = useResource(() => accountService.listQuotations(), []);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('ALL');

  const q = query.trim().toLowerCase();
  const rows = (quotes ?? []).filter(
    (quote) =>
      (status === 'ALL' || quote.status === status) &&
      (!q || quote.id.toLowerCase().includes(q) || quote.project.toLowerCase().includes(q)),
  );

  return (
    <div className="space-y-6">
      <AccountHeader
        title={title}
        subtitle="Request-only quotations. Quotations never convert directly into orders, reserve stock or issue invoices."
        actions={
          <Link href={`${basePath}/new`} className={buttonClass({ variant: 'yellow', size: 'sm' })}>
            New Quotation Request
          </Link>
        }
      />

      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-surface p-4">
        <label className="relative min-w-0 flex-1 basis-56">
          <span className="sr-only">Search quotations</span>
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search quotation reference or project…"
            className={cn(inputClass, 'pl-11')}
          />
        </label>
        <Select
          variant="toolbar"
          aria-label="Filter by status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          options={[
            { value: 'ALL', label: 'All Statuses' },
            { value: 'DRAFT', label: 'Draft' },
            { value: 'SUBMITTED', label: 'Under Review' },
            { value: 'RECEIVED', label: 'Received' },
            { value: 'EXPIRED', label: 'Expired' },
          ]}
        />
      </div>

      <AnimatedSwap swapKey={`${status}-${q}`}>
        {quotes !== undefined && rows.length === 0 ? (
          <EmptyState icon={FileTextIcon} title="No quotations found" description="Try another search or status." />
        ) : (
          <div className="relative overflow-x-auto rounded-lg border border-border bg-surface">
            <table className="w-full text-left text-caption font-text">
              <thead className="border-b border-border bg-panel text-meta font-strong uppercase text-muted">
                <tr>
                  <th scope="col" className="px-4 py-3">Reference</th>
                  <th scope="col" className="px-4 py-3">Date</th>
                  <th scope="col" className="px-4 py-3">Project</th>
                  <th scope="col" className="px-4 py-3">Items</th>
                  <th scope="col" className="px-4 py-3">Indicative / Quoted (Incl. VAT)</th>
                  <th scope="col" className="px-4 py-3">Status</th>
                  <th scope="col" className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((quote) => (
                  <tr key={quote.id}>
                    <td className="whitespace-nowrap px-4 py-3.5 font-strong text-fg">{quote.id}</td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-muted">{formatDate(quote.createdAt)}</td>
                    <td className="min-w-40 px-4 py-3.5 text-fg">{quote.project}</td>
                    <td className="px-4 py-3.5 text-fg">{quote.itemCount}</td>
                    <td className={cn('whitespace-nowrap px-4 py-3.5', QUOTED.has(quote.status) ? 'font-strong text-fg' : 'text-fg')}>
                      {formatMoney(quote.totalIncVat)} ({QUOTED.has(quote.status) ? 'Quoted' : 'Indicative'})
                    </td>
                    <td className="px-4 py-3.5"><StatusBadge status={quote.status} /></td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right">
                      <Link href={`${basePath}/view?id=${quote.id}`} className={panelLinkClass}>
                        {ACTION_LABEL[quote.status] ?? 'View'}
                        <span className="sr-only"> {quote.id}</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </AnimatedSwap>
    </div>
  );
}

/** Screen 035: New quotation request. Products come from the basket when it has any. */
export function NewQuotationView({ basePath = '/account/quotations' }) {
  const router = useRouter();
  const { basket, catalogue, flash } = useShop();
  const [error, setError] = useState(false);
  const [qty, setQty] = useState({});

  useLayoutEffect(() => () => setError(false), []);

  const lines = basket
    .filter((line) => !line.custom && catalogue?.byId[line.productId])
    .map((line) => {
      const product = catalogue.byId[line.productId];
      const variant = product.variants[line.variant];
      return { key: `${line.productId}-${line.variant}`, name: product.name, label: variant?.label, sku: variant?.sku, qty: line.qty };
    });

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const ok = String(form.get('project') || '').trim() && UK_POSTCODE.test(String(form.get('postcode') || '').trim());
    setError(!ok);
    if (!ok) return;
    flash('Quotation request submitted. Our UK sales team reviews requests within 1 business day.');
    router.push(basePath);
  }

  return (
    <div className="space-y-6">
      <BackBar href={basePath} label="All Quotations">
        <StatusBadge status="REQUEST_ONLY" label="Request-only quotation" variant="outline" tone="neutral" />
      </BackBar>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <Panel as="div" padding="lg" stack={6} className="lg:col-span-8">
          <AccountHeader
            title="New Quotation Request"
            subtitle="Submit a project parts list for BBEW pricing review. Requests do not reserve stock or create an order."
          />
          {error ? (
            <Notice tone="danger" role="alert">
              Please enter a project reference and a valid UK delivery postcode before submitting.
            </Notice>
          ) : null}
          <form onSubmit={submit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Field id="nq-project" label="Project Name / Reference">
                <input id="nq-project" name="project" placeholder="e.g. Kensington Mews Refurbishment" className={inputClass} />
              </Field>
              <Field id="nq-postcode" label="UK Delivery Postcode">
                <input id="nq-postcode" name="postcode" placeholder="e.g. SW7 3AA" autoComplete="postal-code" className={cn(inputClass, 'uppercase')} />
              </Field>
            </div>

            {lines.length ? (
              <fieldset className="space-y-2">
                <legend className="mb-2 text-label text-fg">Selected Products &amp; Quantities</legend>
                <ul className="divide-y divide-border rounded-lg border border-border">
                  {lines.map((line) => (
                    <li key={line.key} className="flex items-center justify-between gap-4 p-3.5 text-caption font-text">
                      <div className="min-w-0">
                        <p className="font-strong text-fg">
                          {line.name} ({line.label})
                        </p>
                        <p className="text-meta font-strong text-muted">SKU: {line.sku}</p>
                      </div>
                      <input
                        type="number"
                        min={1}
                        inputMode="numeric"
                        value={qty[line.key] ?? line.qty}
                        onChange={(e) => setQty((v) => ({ ...v, [line.key]: Math.max(1, Math.trunc(Number(e.target.value) || 1)) }))}
                        aria-label={`Quantity of ${line.name}`}
                        className={cn(inputClass, 'w-20 shrink-0 px-2 text-center')}
                      />
                    </li>
                  ))}
                </ul>
              </fieldset>
            ) : (
              <Field id="nq-items" label="Product Codes & Quantities" hint="One per line, for example FLX-50 x6. Products in your basket are listed here automatically.">
                <textarea id="nq-items" name="items" rows={5} placeholder={'FLX-50 x6\nFLD-20 x12\nSMA-2 x8'} className={cn(textareaClass, 'font-mono')} />
              </Field>
            )}

            <Field id="nq-notes" label="Delivery Requirements & Project Notes">
              <textarea id="nq-notes" name="notes" rows={3} placeholder="Tail-lift vehicle required, site access 08:00–12:00…" className={textareaClass} />
            </Field>

            <div className="flex flex-wrap gap-3 pt-2">
              <button type="button" onClick={() => flash('Quotation draft saved')} className={buttonClass({ variant: 'outline' })}>
                Save as Draft
              </button>
              <button type="submit" className={buttonClass({ variant: 'yellow' })}>
                Submit Quotation Request
              </button>
            </div>
          </form>
        </Panel>

        <Panel as="aside" title="How Quotations Work" className="lg:col-span-4">
          <ul className="list-disc space-y-3 pl-4 text-caption font-text text-muted">
            <li>Quotations are reviewed by our UK sales team within 1 business day.</li>
            <li>Approved responses appear only in your own account.</li>
            <li>Quotations never convert automatically into orders or invoices.</li>
          </ul>
        </Panel>
      </div>
    </div>
  );
}

/**
 * Screens 036–042, by the quotation's status: the draft editor (036), the submitted
 * status (037), the received quotation (038) with its PDF (039), revision request (040)
 * and response confirmation (041), and the expired quotation (042).
 */
export function QuotationDetailView({ basePath = '/account/quotations' }) {
  const params = useSearchParams();
  const id = params.get('id') || 'QUO-2026-1038';
  const { data: quote } = useResource(() => accountService.getQuotation(id), [id]);

  if (quote === undefined) return <div className="h-64 animate-pulse rounded-lg bg-panel" />;
  if (!quote) {
    return (
      <div className="space-y-6">
        <BackBar href={basePath} label="All Quotations" />
        <EmptyState icon={FileTextIcon} title="Quotation not found" description={`We couldn’t find quotation ${id} on this account.`} />
      </div>
    );
  }

  if (quote.status === 'DRAFT') return <DraftEditor quote={quote} basePath={basePath} />;
  if (quote.status === 'SUBMITTED') return <SubmittedStatus quote={quote} basePath={basePath} />;
  if (quote.status === 'EXPIRED') return <ExpiredQuote quote={quote} basePath={basePath} />;
  return <ReceivedQuote quote={quote} basePath={basePath} />;
}

/** Screen 036. */
function DraftEditor({ quote, basePath }) {
  const { flash } = useShop();
  const [items, setItems] = useState(quote.items);
  const [saved, setSaved] = useState(false);
  useLayoutEffect(() => () => setSaved(false), []);

  return (
    <div className="space-y-6">
      <BackBar href={basePath} label="All Quotations" />
      <AccountHeader
        title={`Edit Quotation Draft: ${quote.id}`}
        subtitle={`${quote.project} · Saved ${formatDate(quote.createdAt)} · Not yet submitted`}
        actions={
          <>
            <button type="button" onClick={() => setSaved(true)} className={buttonClass({ variant: 'outline', size: 'sm' })}>
              Save Draft
            </button>
            <button type="button" onClick={() => flash(`Quotation ${quote.id} submitted for review`)} className={buttonClass({ variant: 'yellow', size: 'sm' })}>
              Submit Request
            </button>
          </>
        }
      />
      {saved ? (
        <Notice tone="success" role="status" icon>
          Draft changes saved to your account.
        </Notice>
      ) : null}

      <Panel title="Draft Line Items">
        {items.length ? (
          <ul className="divide-y divide-border text-caption font-text">
            {items.map((item) => (
              <li key={item.sku} className="flex flex-wrap items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <p className="font-strong text-fg">{item.name}</p>
                  <p className="text-meta font-strong text-muted">
                    SKU: {item.sku} · Indicative: {formatMoney(item.unitExcVat)} each Excl. VAT
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min={1}
                    inputMode="numeric"
                    value={item.qty}
                    onChange={(e) =>
                      setItems((list) =>
                        list.map((i) => (i.sku === item.sku ? { ...i, qty: Math.max(1, Math.trunc(Number(e.target.value) || 1)) } : i)),
                      )
                    }
                    aria-label={`Quantity of ${item.name}`}
                    className={cn(inputClass, 'w-20 px-2 text-center')}
                  />
                  <button
                    type="button"
                    onClick={() => setItems((list) => list.filter((i) => i.sku !== item.sku))}
                    className="pressable inline-flex min-h-11 items-center px-1 text-meta font-strong text-danger hover:underline"
                  >
                    Remove<span className="sr-only"> {item.name}</span>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-caption font-text text-muted">This draft has no lines. Add products from the shop, then request a quotation.</p>
        )}
      </Panel>

      <Panel as="div" stack={3}>
        <label htmlFor="draft-notes" className="block text-h5 text-fg">
          Project &amp; Delivery Notes
        </label>
        <textarea id="draft-notes" rows={3} defaultValue={quote.notes} className={textareaClass} />
      </Panel>
    </div>
  );
}

/** Screen 037. */
function SubmittedStatus({ quote, basePath }) {
  const steps = [
    { state: 'Completed', title: 'Request Submitted', note: `${formatDate(quote.createdAt)} · ${quote.itemCount} items`, tone: 'done' },
    { state: 'Current Stage', title: 'Under BBEW Sales Review', note: 'Checking volume and delivery pricing', tone: 'current' },
    { state: 'Next', title: 'Quotation Response Issued', note: 'No stock reserved while pending', tone: 'next' },
  ];
  return (
    <div className="space-y-6">
      <BackBar href={basePath} label="All Quotations">
        <StatusBadge status={quote.status} variant="outline" />
      </BackBar>
      <AccountHeader
        eyebrow="Quotation request status"
        title={`Quotation ${quote.id}`}
        subtitle={`Submitted ${formatDate(quote.createdAt)} · ${quote.project} · Visible only to your account`}
      />

      <Panel as="div" stack="none" className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {steps.map((step) => (
          <div
            key={step.title}
            className={cn(
              'space-y-1 rounded-lg border p-4',
              step.tone === 'done' && 'border-border bg-panel',
              step.tone === 'current' && 'border-primary bg-primary-soft',
              step.tone === 'next' && 'border-border',
            )}
          >
            <p className={cn('text-meta font-strong', step.tone === 'done' ? 'text-success' : step.tone === 'current' ? 'text-fg' : 'text-muted')}>
              {step.state}
            </p>
            <p className={cn('text-h5', step.tone === 'next' ? 'text-muted' : 'text-fg')}>{step.title}</p>
            <p className="text-caption font-text text-muted">{step.note}</p>
          </div>
        ))}
      </Panel>

      <Panel title="Submitted Request Summary">
        <ul className="divide-y divide-border text-caption font-text">
          {quote.items.map((item) => (
            <li key={item.sku} className="flex justify-between gap-4 py-3 first:pt-0">
              <span className="text-fg">
                {item.name} ({item.sku}) × {item.qty}
              </span>
              <span className="shrink-0 font-strong text-fg">{formatMoney(item.lineExcVat)} Excl. VAT (indicative)</span>
            </li>
          ))}
        </ul>
        <p className="border-t border-border pt-2 text-caption font-text text-muted">
          Request-only submission. Quotations do not convert directly into orders or create payment obligations.
        </p>
      </Panel>
    </div>
  );
}

/** Screens 038–041. */
function ReceivedQuote({ quote, basePath }) {
  const { flash } = useShop();
  const [mode, setMode] = useState('details'); // details | pdf | revise | accepted
  const [declined, setDeclined] = useState(false);
  const [recordedAt, setRecordedAt] = useState('');
  const [revisionError, setRevisionError] = useState(false);

  // Transient views close when the route is hidden (Activity).
  useLayoutEffect(
    () => () => {
      setMode('details');
      setRevisionError(false);
    },
    [],
  );

  const totals = [
    { label: 'Subtotal Excl. VAT', value: formatMoney(quote.subtotalExcVat) },
    { label: 'UK VAT (20%)', value: formatMoney(quote.vatAmount) },
    { label: 'Total Incl. VAT', value: formatMoney(quote.totalIncVat), total: true },
  ];

  return (
    <AnimatedSwap swapKey={mode}>
      {mode === 'pdf' ? (
        <div className="mx-auto max-w-4xl space-y-6">
          <BackBar onClick={() => setMode('details')} label="Back to Quotation">
            <button type="button" onClick={() => window.print()} className={buttonClass({ variant: 'outline', size: 'sm' })}>
              <PrintIcon />
              Print
            </button>
            <button type="button" onClick={() => flash('Preparing the PDF…')} className={buttonClass({ variant: 'dark', size: 'sm' })}>
              <DownloadIcon />
              Download PDF
            </button>
          </BackBar>
          <DocumentSheet
            title="Quotation"
            meta={[
              <strong key="ref" className="font-strong text-fg">Ref: {quote.id}</strong>,
              `Issued: ${formatDate(quote.createdAt)} · Valid until: ${formatDate(quote.validUntil)}`,
            ]}
            parties={[
              { label: 'Prepared for', lines: ['Oliver Bennett', `Project: ${quote.project}`] },
              { label: 'Currency & tax', lines: ['GBP (£) · UK Standard VAT (20%)'] },
            ]}
            headers={[{ label: 'SKU' }, { label: 'Description' }, { label: 'Qty', align: 'right' }, { label: 'Net unit', align: 'right' }, { label: 'Net total', align: 'right' }]}
            rows={quote.items.map((item) => ({
              key: item.sku,
              cells: [item.sku, item.name, item.qty, formatMoney(item.unitExcVat), formatMoney(item.lineExcVat)],
            }))}
            totals={totals}
            footnote="Informational quotation only. This document is not a VAT invoice, does not reserve stock and does not create a binding order."
          />
        </div>
      ) : mode === 'revise' ? (
        <div className="space-y-6">
          <BackBar onClick={() => setMode('details')} label="Back to Quotation" />
          <FlowCard>
            <div className="space-y-1">
              <h1 className="text-h2 text-fg">Request a Quotation Revision</h1>
              <p className="text-body font-text text-muted">
                Adjust requested quantities or specify updated delivery requirements for {quote.id}.
              </p>
            </div>
            {revisionError ? (
              <Notice tone="danger" role="alert">
                Please provide revision notes explaining the requested change.
              </Notice>
            ) : null}
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                const notes = String(new FormData(e.currentTarget).get('notes') || '').trim();
                setRevisionError(!notes);
                if (!notes) return;
                flash(`Revision requested for ${quote.id}`);
                setMode('details');
              }}
              className="space-y-4"
            >
              <ul className="divide-y divide-border rounded-lg border border-border text-caption font-text">
                {quote.items.map((item) => (
                  <li key={item.sku} className="flex items-center justify-between gap-4 p-3.5">
                    <span className="text-fg">
                      {item.name} ({item.sku})
                    </span>
                    <input
                      type="number"
                      min={1}
                      inputMode="numeric"
                      name={`qty-${item.sku}`}
                      defaultValue={item.qty}
                      aria-label={`Quantity of ${item.name}`}
                      className={cn(inputClass, 'w-20 shrink-0 px-2 text-center')}
                    />
                  </li>
                ))}
              </ul>
              <Field id="rev-notes" label="Revision Reason & Notes">
                <textarea
                  id="rev-notes"
                  name="notes"
                  rows={3}
                  placeholder="e.g. Increased quantity to 25 units; please confirm revised unit pricing."
                  className={textareaClass}
                />
              </Field>
              <div className="flex flex-wrap gap-3 pt-2">
                <button type="button" onClick={() => setMode('details')} className={buttonClass({ variant: 'outline' })}>
                  Cancel
                </button>
                <button type="submit" className={buttonClass({ variant: 'yellow' })}>
                  Submit Revision Request
                </button>
              </div>
            </form>
          </FlowCard>
        </div>
      ) : mode === 'accepted' ? (
        <div className="space-y-6">
          <BackBar href={basePath} label="All Quotations" />
          <FlowCard className="max-w-lg text-center">
            <span aria-hidden="true" className="mx-auto grid size-14 place-items-center rounded-full bg-primary text-on-primary">
              <CheckIcon className="size-7" />
            </span>
            <div className="space-y-2">
              <h1 className="text-h2 text-fg">Informational response recorded</h1>
              <p className="text-body font-text text-pretty text-muted">
                Your acceptance of quotation <strong className="font-strong text-fg">{quote.id}</strong> has been logged for reference only. No
                order has been placed, no stock is reserved and no payment or invoice has been created.
              </p>
            </div>
            <dl className="space-y-2 rounded-lg bg-panel p-4 text-left">
              <Row label="Quotation Reference" tone="muted">
                <span className="font-strong text-fg">{quote.id}</span>
              </Row>
              <Row label="Recorded Status" tone="muted">
                <span className="font-strong text-success">Accepted (Informational)</span>
              </Row>
              <Row label="Quoted Total" tone="muted">
                <span className="font-strong text-fg">{formatMoney(quote.totalIncVat)} Incl. VAT</span>
              </Row>
              <Row label="Recorded On" tone="muted">
                <span className="text-fg">{recordedAt}</span>
              </Row>
            </dl>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <button type="button" onClick={() => setMode('details')} className={buttonClass({ variant: 'yellow' })}>
                View Quotation
              </button>
              <Link href={basePath} className={buttonClass({ variant: 'outline' })}>
                All Quotations
              </Link>
            </div>
          </FlowCard>
        </div>
      ) : (
        <div className="space-y-6">
          <BackBar href={basePath} label="All Quotations">
            <button type="button" onClick={() => setMode('pdf')} className={buttonClass({ variant: 'outline', size: 'sm' })}>
              Preview PDF
            </button>
            <button type="button" onClick={() => setMode('revise')} className={buttonClass({ variant: 'outline', size: 'sm' })}>
              Request Revision
            </button>
          </BackBar>
          <AccountHeader
            align="start"
            eyebrow="Issued quotation response · original requester only"
            title={`Quotation ${quote.id}`}
            subtitle={`Issued ${formatDate(quote.createdAt)} · Valid until ${formatDate(quote.validUntil)} · ${quote.project}`}
            actions={<StatusBadge status={quote.status} prefix="Status" variant="outline" />}
          />
          {declined ? (
            <Notice tone="info" role="status">
              Informational status updated. Declining or accepting a quotation does not place an order, reserve stock or generate an invoice.
            </Notice>
          ) : null}

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <Panel className="lg:col-span-8" title="BBEW Quoted Line Items">
              <ul className="divide-y divide-border text-caption font-text">
                {quote.items.map((item) => (
                  <li key={item.sku} className="flex flex-wrap items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
                    <div className="min-w-0">
                      <p className="font-strong text-fg">
                        {item.name} ({item.sku})
                      </p>
                      <p className="text-meta font-strong text-muted">
                        Qty: {item.qty} · Quoted unit: {formatMoney(item.unitExcVat)} Excl. VAT
                      </p>
                    </div>
                    <p className="font-strong text-fg">{formatMoney(item.lineExcVat)} Excl. VAT</p>
                  </li>
                ))}
              </ul>
            </Panel>

            <div className="space-y-6 lg:col-span-4">
              <Panel as="aside" title="Quoted Totals (GBP)">
                <dl className="space-y-2">
                  {totals.map((t) => (
                    <Row key={t.label} label={t.label} tone={t.total ? 'total' : 'muted'} divider={t.total}>
                      {t.value}
                    </Row>
                  ))}
                </dl>
                {quote.notes ? <p className="text-caption font-text text-muted">{quote.notes}</p> : null}
              </Panel>
              <Panel as="aside" title="Informational Response">
                <p className="text-caption font-text text-pretty text-muted">
                  Record your response for reference only. No checkout, payment or stock reservation occurs here.
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setRecordedAt(formatDateTime(new Date().toISOString()));
                      setMode('accepted');
                    }}
                    className={buttonClass({ variant: 'yellow', size: 'sm', block: true })}
                  >
                    Accept (Info)
                  </button>
                  <button type="button" onClick={() => setDeclined(true)} className={buttonClass({ variant: 'outline', size: 'sm', block: true })}>
                    Decline (Info)
                  </button>
                </div>
              </Panel>
            </div>
          </div>
        </div>
      )}
    </AnimatedSwap>
  );
}

/** Screen 042. */
function ExpiredQuote({ quote, basePath }) {
  return (
    <div className="space-y-6">
      <BackBar href={basePath} label="All Quotations" />
      <div className="animate-appear flex flex-wrap items-center justify-between gap-4 rounded-lg border border-danger bg-surface p-5 sm:p-6">
        <div className="min-w-0 space-y-1">
          <h1 className="text-h2 text-fg">Quotation {quote.id} Has Expired</h1>
          <p className="text-body font-text text-muted">
            {quote.project} · Issued {formatDate(quote.createdAt)} · Validity ended {formatDate(quote.validUntil)}. Expired quotations are
            read-only and cannot be accepted.
          </p>
        </div>
        <Link href={`${basePath}/new`} className={buttonClass({ variant: 'yellow' })}>
          Start New Quotation Request
        </Link>
      </div>

      <Panel title="Historical Quoted Items (Expired)">
        <ul className="divide-y divide-border text-caption font-text">
          {quote.items.map((item) => (
            <li key={item.sku} className="flex justify-between gap-4 py-3 first:pt-0">
              <span className="text-fg">
                {item.name} ({item.sku}) × {item.qty}
              </span>
              <span className="shrink-0 text-muted">{formatMoney(item.lineExcVat)} Excl. VAT</span>
            </li>
          ))}
        </ul>
        <dl>
          <Row label="Historical Quoted Total (Incl. VAT)" tone="total" divider>
            {formatMoney(quote.totalIncVat)}
          </Row>
        </dl>
      </Panel>
    </div>
  );
}

