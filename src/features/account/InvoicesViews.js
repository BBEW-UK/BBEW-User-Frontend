'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useLayoutEffect, useState } from 'react';

import { DownloadIcon, PrintIcon, ReceiptIcon, SearchIcon } from '@/components/icons';
import { EmptyState, inputClass } from '@/components/shop/PageShell';
import { StatusBadge } from '@/components/shop/StatusBadge';
import { buttonClass } from '@/components/ui/button';
import { Select } from '@/components/ui/Select';
import { SlidePanels } from '@/components/ui/SlidePanels';
import { Tabs } from '@/components/ui/Tabs';
import { cn } from '@/lib/cn';
import { formatDate, formatMoney } from '@/lib/format';
import { useResource } from '@/lib/hooks/useResource';
import { accountService } from '@/lib/services/account';

import { AccountHeader, BackBar, DocumentSheet, FactTiles, Notice, panelLinkClass } from './ui';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const monthKey = (iso) => iso.slice(0, 7); // YYYY-MM
const monthLabel = (key) => `${MONTHS[Number(key.slice(5, 7)) - 1]} ${key.slice(0, 4)}`;

const COPY = {
  invoices: {
    title: 'Issued Invoices',
    subtitle: 'VAT invoice snapshots issued for your own account orders. Credit notes are listed separately from invoices, refunds and payments.',
    placeholder: 'Search invoice ref or order number…',
    empty: 'No issued invoices match your search or date filter.',
  },
  credits: {
    title: 'Issued Credit Notes',
    subtitle: 'Credit notes issued for your account. Credit notes are accounting adjustments, separate from card or bank refund payments.',
    placeholder: 'Search credit note ref, invoice or return…',
    empty: 'No issued credit notes match your search.',
  },
};

/** Screens 051 (invoices), 053 (credit notes) and 092 (trade). */
export function InvoicesCentreView({ title, basePath = '/account/invoices' }) {
  const [tab, setTab] = useState('invoices');
  const [query, setQuery] = useState('');
  const [month, setMonth] = useState('all');
  const { data: invoices } = useResource(() => accountService.listInvoices(), []);
  const { data: credits } = useResource(() => accountService.listCreditNotes(), []);

  useLayoutEffect(() => () => setMonth('all'), []);

  const copy = COPY[tab];
  const docs = (tab === 'invoices' ? invoices : credits) ?? [];
  const months = [...new Set(docs.map((d) => monthKey(d.issuedAt)))].sort().reverse();
  const q = query.trim().toLowerCase();
  const rows = docs.filter(
    (d) =>
      (month === 'all' || monthKey(d.issuedAt) === month) &&
      (!q || [d.id, d.orderId, d.invoiceId, d.returnId].some((ref) => ref?.toLowerCase().includes(q))),
  );
  const choose = (next) => {
    setTab(next);
    setMonth('all');
  };

  return (
    <div className="space-y-6">
      <AccountHeader
        title={title ?? copy.title}
        subtitle={copy.subtitle}
        actions={
          <Tabs
            ariaLabel="Invoices or credit notes"
            variant="ink"
            value={tab}
            onChange={choose}
            tabs={[
              { value: 'invoices', label: `Invoices (${invoices?.length ?? 0})` },
              { value: 'credits', label: `Credit Notes (${credits?.length ?? 0})` },
            ]}
          />
        }
      />

      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-surface p-4">
        <label className="relative min-w-0 flex-1 basis-60">
          <span className="sr-only">Search {tab === 'invoices' ? 'invoices' : 'credit notes'}</span>
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.placeholder}
            className={cn(inputClass, 'pl-11')}
          />
        </label>
        <Select
          variant="toolbar"
          aria-label="Filter by issue month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          options={[{ value: 'all', label: 'All Dates' }, ...months.map((key) => ({ value: key, label: monthLabel(key) }))]}
        />
      </div>

      <SlidePanels index={tab === 'invoices' ? 0 : 1} panelKey={tab}>
        {rows.length === 0 && (tab === 'invoices' ? invoices : credits) !== undefined ? (
          <EmptyState icon={ReceiptIcon} title="Nothing to show" description={copy.empty} />
        ) : (
          <div className="relative overflow-x-auto rounded-lg border border-border bg-surface">
            <table className="w-full border-collapse text-left text-caption font-text">
              <thead className="border-b border-border bg-panel text-meta font-strong uppercase tracking-wider text-muted">
                <tr>
                  <th scope="col" className="px-5 py-3.5">{tab === 'invoices' ? 'Invoice Ref' : 'Credit Note Ref'}</th>
                  <th scope="col" className="px-4 py-3.5">{tab === 'invoices' ? 'Order' : 'Invoice / Return'}</th>
                  <th scope="col" className="px-4 py-3.5">Issue Date</th>
                  <th scope="col" className="px-4 py-3.5 text-right">{tab === 'invoices' ? 'Net' : 'Net Credit'}</th>
                  <th scope="col" className="px-4 py-3.5 text-right">VAT (20%)</th>
                  <th scope="col" className="px-4 py-3.5 text-right">{tab === 'invoices' ? 'Gross' : 'Gross Credit'}</th>
                  <th scope="col" className="px-4 py-3.5">Document Status</th>
                  <th scope="col" className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((d) => {
                  const href = `${basePath}/view?id=${d.id}&type=${tab === 'invoices' ? 'invoice' : 'credit'}`;
                  return (
                    <tr key={d.id} className="hover:bg-panel">
                      <td className="whitespace-nowrap px-5 py-4 font-strong text-fg">{d.id}</td>
                      <td className="whitespace-nowrap px-4 py-4">
                        {tab === 'invoices' ? (
                          d.orderId?.startsWith('BBEW-') ? (
                            <Link href={`/account/orders/view?id=${d.orderId}`} className={panelLinkClass}>
                              {d.orderId}
                            </Link>
                          ) : (
                            <span className="text-fg">{d.orderId}</span>
                          )
                        ) : (
                          <span className="text-fg">
                            {d.invoiceId}
                            {d.returnId ? ` · ${d.returnId}` : ''}
                          </span>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-muted">{formatDate(d.issuedAt)}</td>
                      <td className="whitespace-nowrap px-4 py-4 text-right">{formatMoney(d.subtotalExcVat)}</td>
                      <td className="whitespace-nowrap px-4 py-4 text-right">{formatMoney(d.vatAmount)}</td>
                      <td className="whitespace-nowrap px-4 py-4 text-right font-strong text-fg">{formatMoney(d.totalIncVat)}</td>
                      <td className="px-4 py-4"><StatusBadge status={d.status} variant="outline" /></td>
                      <td className="whitespace-nowrap px-5 py-4 text-right">
                        <span className="inline-flex gap-2">
                          <Link href={href} className={buttonClass({ variant: 'yellow', size: 'sm' })}>
                            View Details<span className="sr-only"> {d.id}</span>
                          </Link>
                          <Link href={`${href}&print=1`} className={buttonClass({ variant: 'outline', size: 'sm' })}>
                            PDF<span className="sr-only"> {d.id}</span>
                          </Link>
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </SlidePanels>
    </div>
  );
}

/** Screens 052 (invoice) and 054 (credit note): details and PDF preview. */
export function DocumentPreviewView({ backHref = '/account/invoices' }) {
  const params = useSearchParams();
  const id = params.get('id') || 'INV-2026-0142';
  const isCredit = params.get('type') === 'credit' || id.startsWith('CN-');
  const { data: doc } = useResource(() => (isCredit ? accountService.getCreditNote(id) : accountService.getInvoice(id)), [id, isCredit]);
  const [preparing, setPreparing] = useState(false);
  const printNow = params.get('print') === '1';
  useLayoutEffect(() => () => setPreparing(false), []);
  // "PDF" from the listing opens the print dialog once the document is on screen.
  useEffect(() => {
    if (doc && printNow) window.print();
  }, [doc, printNow]);

  const back = (
    <BackBar href={backHref} label={isCredit ? 'Back to Credit Notes' : 'Back to Invoices'}>
      {doc ? (
        <>
          <StatusBadge status="SNAPSHOT" label="Immutable issued snapshot" variant="outline" tone="neutral" />
          {!isCredit && doc.orderId?.startsWith('BBEW-') ? (
            <Link href={`/account/orders/view?id=${doc.orderId}`} className={buttonClass({ variant: 'outline', size: 'sm' })}>
              View Order
            </Link>
          ) : null}
          <button type="button" onClick={() => window.print()} className={buttonClass({ variant: 'outline', size: 'sm' })}>
            <PrintIcon />
            Print
          </button>
          <button type="button" onClick={() => setPreparing(true)} className={buttonClass({ variant: 'dark', size: 'sm' })}>
            <DownloadIcon />
            Download PDF
          </button>
        </>
      ) : null}
    </BackBar>
  );

  if (doc === undefined) return <div className="h-64 animate-pulse rounded-lg bg-panel" />;
  if (!doc) {
    return (
      <div className="space-y-6">
        {back}
        <EmptyState icon={ReceiptIcon} title="Document not found" description={`We couldn’t find ${id} on this account.`} />
      </div>
    );
  }

  const gross = isCredit ? `−${formatMoney(doc.totalIncVat)}` : formatMoney(doc.totalIncVat);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {back}
      {preparing ? (
        <Notice tone="plain" role="status">
          Preparing the PDF for <strong className="font-strong">{doc.id}</strong> (read-only {isCredit ? 'VAT credit note' : 'accounting record'}).
        </Notice>
      ) : null}

      <FactTiles
        items={
          isCredit
            ? [
                { label: 'Credit Note Ref', value: doc.id },
                { label: 'Original Invoice', value: doc.invoiceId },
                { label: 'Issue Date', value: formatDate(doc.issuedAt) },
                { label: 'Gross Credit (Incl. VAT)', value: gross },
              ]
            : [
                { label: 'Invoice Reference', value: doc.id },
                { label: 'Related Order', value: doc.orderId },
                { label: 'Issue Date', value: formatDate(doc.issuedAt) },
                { label: 'Gross Total (Incl. VAT)', value: gross },
              ]
        }
      />

      <DocumentSheet
        title={isCredit ? 'VAT Credit Note' : 'Tax Invoice'}
        meta={[
          <>
            {isCredit ? 'Credit Note No' : 'Invoice No'}: <strong className="font-strong text-fg">{doc.id}</strong>
          </>,
          <>
            {isCredit ? 'Issue Date' : 'Tax Point / Issue Date'}: <strong className="font-strong text-fg">{formatDate(doc.issuedAt)}</strong>
          </>,
          doc.dueAt ? (
            <>
              Payment due: <strong className="font-strong text-fg">{formatDate(doc.dueAt)}</strong>
            </>
          ) : null,
        ].filter(Boolean)}
        parties={
          isCredit
            ? [
                { label: 'Credited to', lines: [doc.accountName] },
                {
                  label: 'Linked records',
                  lines: [`Invoice: ${doc.invoiceId}`, doc.returnId ? `Approved return: ${doc.returnId}` : null, doc.reason].filter(Boolean),
                },
              ]
            : [
                { label: 'Billed to', lines: [doc.accountName, doc.billingAddress].filter(Boolean) },
                { label: 'Order', lines: [doc.orderId, doc.poRef ? `Reference: ${doc.poRef}` : null].filter(Boolean) },
              ]
        }
        headers={[
          { label: 'SKU & Description' },
          { label: 'Qty', align: 'right' },
          { label: 'Unit Net', align: 'right' },
          { label: 'VAT (20%)', align: 'right' },
          { label: 'Line Net', align: 'right' },
        ]}
        rows={doc.lines.map((l) => ({
          key: l.sku,
          cells: [
            <>
              <strong className="font-strong text-fg">{l.sku}</strong> — {l.description}
            </>,
            l.qty,
            l.unitExcVat ? formatMoney(l.unitExcVat) : '—',
            formatMoney(l.vat),
            formatMoney(l.net),
          ],
        }))}
        totals={[
          { label: 'Net Subtotal', value: formatMoney(doc.subtotalExcVat) },
          { label: 'UK VAT (20%)', value: formatMoney(doc.vatAmount) },
          { label: isCredit ? 'Gross Credit' : 'Gross Total', value: gross, total: true },
        ]}
        footnote={
          isCredit
            ? 'This credit note is a read-only accounting adjustment. Refund payments to your card or bank are recorded separately.'
            : 'This document is a read-only accounting snapshot generated at dispatch. Payments, refunds and credit notes are recorded as separate entries.'
        }
      />
    </div>
  );
}
