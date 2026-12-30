'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useId, useLayoutEffect, useState } from 'react';

import { AttachFileIcon, DownloadIcon, ImageIcon, LifeBuoyIcon, MapPinIcon, SearchIcon, UploadIcon } from '@/components/icons';
import { EmptyState, Field, inputClass, textareaClass } from '@/components/shop/PageShell';
import { StatusBadge } from '@/components/shop/StatusBadge';
import { buttonClass } from '@/components/ui/button';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { AnimatedSwap } from '@/components/ui/MotionPrimitives';
import { Select } from '@/components/ui/Select';
import { cn } from '@/lib/cn';
import { formatDate, formatDateTime } from '@/lib/format';
import { useResource } from '@/lib/hooks/useResource';
import { accountService } from '@/lib/services/account';
import { useShop } from '@/lib/shop/ShopProvider';

import { AccountDialog, AccountHeader, ActionPair, BackBar, Notice } from './ui';

const UK_POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;
const USAGE = [
  { value: 'both', label: 'Delivery & Billing' },
  { value: 'delivery', label: 'Delivery Only' },
  { value: 'billing', label: 'Billing Only' },
];
const usageOf = (addr) => addr.usage ?? (addr.isDefaultBilling ? 'both' : 'delivery');

/** Screens 062 (add) and 063 (edit): a UK address form. */
function AddressEditor({ address, onCancel, onSave }) {
  const isNew = !address;
  const [usage, setUsage] = useState(isNew ? 'both' : usageOf(address));
  const [error, setError] = useState(false);
  const [lookupHint, setLookupHint] = useState('Or fill in the manual UK address fields below.');

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (key) => String(form.get(key) || '').trim();
    const ok = value('line1') && value('city') && UK_POSTCODE.test(value('postcode'));
    setError(!ok);
    if (!ok) return;
    onSave({
      ...(address ?? { id: `addr-${value('postcode').replace(/\s+/g, '').toLowerCase()}`, scope: 'PERSONAL', recipient: '' }),
      usage,
      label: value('label') || value('line1'),
      line1: value('line1'),
      line2: value('line2'),
      city: value('city'),
      county: value('county'),
      postcode: value('postcode').toUpperCase(),
      isDefaultShipping: form.get('defaultDelivery') === 'on',
      isDefaultBilling: isNew ? Boolean(address?.isDefaultBilling) : form.get('defaultBilling') === 'on',
    });
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <BackBar onClick={onCancel} label="Back to Address Book">
        <StatusBadge status="ADDRESS" label={isNew ? 'Add UK address' : 'Edit UK address'} variant="outline" tone="neutral" />
      </BackBar>
      <AccountHeader
        title={isNew ? 'Add New Address' : 'Edit Saved Address'}
        subtitle={
          isNew
            ? 'Use UK postcode lookup or enter your address manually. Country is fixed to United Kingdom.'
            : 'Changes apply to future orders only. Historical order and invoice addresses remain unchanged.'
        }
      />
      {error ? (
        <Notice tone="danger" role="alert">
          Please enter a valid street address, town/city and UK postcode.
        </Notice>
      ) : null}

      <form noValidate onSubmit={submit} className="animate-appear space-y-5 rounded-lg border border-border bg-surface p-5 sm:p-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="addr-usage" label="Address Usage">
            <Select id="addr-usage" value={usage} onChange={(e) => setUsage(e.target.value)} options={USAGE} />
          </Field>
          <Field id="addr-label" label="Address Label">
            <input id="addr-label" name="label" defaultValue={address?.label} placeholder="e.g. Home, Workshop" className={inputClass} />
          </Field>
        </div>

        {isNew ? (
          <div className="space-y-2 rounded-lg border border-border bg-panel p-4">
            <label htmlFor="addr-lookup" className="block text-meta font-strong uppercase tracking-wider text-muted">
              UK postcode lookup (with manual fallback)
            </label>
            <div className="flex gap-2.5">
              <input id="addr-lookup" placeholder="e.g. SW1A 1AA" autoComplete="off" className={cn(inputClass, 'flex-1 uppercase')} />
              <button
                type="button"
                onClick={() => setLookupHint('Postcode lookup isn’t available yet. Please enter the address below.')}
                className={buttonClass({ variant: 'dark', size: 'sm' })}
              >
                Find Address
              </button>
            </div>
            <p role="status" className="text-meta font-strong text-muted">
              {lookupHint}
            </p>
          </div>
        ) : null}

        <Field id="addr-line2" label="Company / Building Name (Optional)">
          <input id="addr-line2" name="line2" defaultValue={address?.line2} placeholder="Flat, unit or building name" className={inputClass} />
        </Field>
        <Field id="addr-line1" label="Street Address">
          <input
            id="addr-line1"
            name="line1"
            defaultValue={address?.line1}
            placeholder="House number and street name"
            autoComplete="address-line1"
            className={inputClass}
          />
        </Field>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="addr-city" label="Town / City">
            <input id="addr-city" name="city" defaultValue={address?.city} placeholder="e.g. Birmingham" autoComplete="address-level2" className={inputClass} />
          </Field>
          <Field id="addr-county" label="County (Optional)">
            <input id="addr-county" name="county" defaultValue={address?.county} placeholder="e.g. West Midlands" className={inputClass} />
          </Field>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="addr-postcode" label="UK Postcode">
            <input
              id="addr-postcode"
              name="postcode"
              defaultValue={address?.postcode}
              placeholder="e.g. B12 0AB"
              autoComplete="postal-code"
              className={cn(inputClass, 'uppercase')}
            />
          </Field>
          <Field id="addr-country" label="Country">
            <input id="addr-country" value="United Kingdom" disabled className={inputClass} />
          </Field>
        </div>
        <div className="space-y-2">
          <label className="flex cursor-pointer items-center gap-2.5 text-caption font-text text-fg">
            <input type="checkbox" name="defaultDelivery" defaultChecked={address?.isDefaultShipping} className="size-4 accent-ink" />
            {isNew ? 'Set as my default delivery address' : 'Default Delivery Address'}
          </label>
          {!isNew ? (
            <label className="flex cursor-pointer items-center gap-2.5 text-caption font-text text-fg">
              <input type="checkbox" name="defaultBilling" defaultChecked={address?.isDefaultBilling} className="size-4 accent-ink" />
              Default Billing Address
            </label>
          ) : null}
        </div>
        <div className="flex justify-end gap-3 border-t border-border pt-4">
          <button type="button" onClick={onCancel} className={buttonClass({ variant: 'outline' })}>
            Cancel
          </button>
          <button type="submit" className={buttonClass({ variant: 'yellow' })}>
            {isNew ? 'Save Address' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}

/** Screens 061–064 and 096–097: address book with add, edit and delete. */
export function AddressBookView({ scope = 'PERSONAL', title = 'Address Book' }) {
  const { data } = useResource(() => accountService.listAddresses(scope), [scope]);
  const { flash } = useShop();
  const [local, setLocal] = useState(null);
  const [editing, setEditing] = useState(null); // null | 'new' | address
  const [deleting, setDeleting] = useState(null);
  const [notice, setNotice] = useState(false);

  useLayoutEffect(
    () => () => {
      setEditing(null);
      setDeleting(null);
      setNotice(false);
    },
    [],
  );

  const list = local ?? data ?? [];
  const setDefault = (id) => {
    setLocal(list.map((a) => ({ ...a, isDefaultShipping: a.id === id })));
    setNotice(true);
  };

  if (editing) {
    return (
      <AddressEditor
        address={editing === 'new' ? null : editing}
        onCancel={() => setEditing(null)}
        onSave={(saved) => {
          const exists = list.some((a) => a.id === saved.id);
          let next = exists ? list.map((a) => (a.id === saved.id ? saved : a)) : [...list, saved];
          if (saved.isDefaultShipping) next = next.map((a) => ({ ...a, isDefaultShipping: a.id === saved.id }));
          setLocal(next);
          flash(exists ? 'Address updated' : 'Address saved');
          setEditing(null);
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      <AccountHeader
        title={title}
        subtitle={
          scope === 'BUSINESS'
            ? 'Manage head office billing addresses and site delivery addresses for your trade account.'
            : 'Manage personal UK delivery and billing addresses. Historical order addresses remain unchanged. Trade site addresses are managed separately.'
        }
        actions={
          <button type="button" onClick={() => setEditing('new')} className={buttonClass({ variant: 'yellow', size: 'sm' })}>
            Add Address
          </button>
        }
      />
      {notice ? (
        <Notice tone="plain" role="status">
          Default delivery address updated for future checkouts.
        </Notice>
      ) : null}

      {data !== undefined && list.length === 0 ? (
        <EmptyState icon={MapPinIcon} title="No saved addresses" description="Add a UK delivery or billing address to speed up checkout." />
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {list.map((addr) => {
            const primary = addr.isDefaultShipping;
            return (
              <article
                key={addr.id}
                className={cn('animate-appear space-y-4 rounded-lg bg-surface p-5 sm:p-6', primary ? 'border-2 border-selected' : 'border border-border')}
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-meta font-strong uppercase tracking-wider text-muted">
                      {USAGE.find((u) => u.value === usageOf(addr))?.label}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {addr.isDefaultShipping ? <StatusBadge status="DEFAULT" label="Default Delivery" tone="active" /> : null}
                      {addr.isDefaultBilling ? <StatusBadge status="DEFAULT" label="Default Billing" tone="neutral" variant="outline" /> : null}
                      {!addr.isDefaultShipping && !addr.isDefaultBilling ? (
                        <StatusBadge status="SECONDARY" label="Secondary" tone="muted" variant="outline" />
                      ) : null}
                    </div>
                  </div>
                  <h2 className="text-h5 text-fg">{addr.label}</h2>
                </div>
                <address className="space-y-0.5 text-caption font-text not-italic text-muted">
                  {addr.recipient ? <p className="font-strong text-fg">{addr.recipient}</p> : null}
                  <p>{addr.line1}</p>
                  {addr.line2 ? <p>{addr.line2}</p> : null}
                  <p>
                    {addr.city}
                    {addr.county ? `, ${addr.county}` : ''}
                  </p>
                  <p className="font-medium text-fg">{addr.postcode} · United Kingdom</p>
                </address>
                <div className="flex flex-wrap gap-2 border-t border-border pt-3">
                  {!primary ? (
                    <button type="button" onClick={() => setDefault(addr.id)} className={buttonClass({ variant: 'yellow', size: 'sm' })}>
                      Set Default Delivery
                    </button>
                  ) : null}
                  <button type="button" onClick={() => setEditing(addr)} className={buttonClass({ variant: 'outline', size: 'sm' })}>
                    Edit<span className="sr-only"> {addr.label}</span>
                  </button>
                  <button type="button" onClick={() => setDeleting(addr)} className={buttonClass({ variant: 'dangerOutline', size: 'sm' })}>
                    Delete<span className="sr-only"> {addr.label}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <AccountDialog open={Boolean(deleting)} onClose={() => setDeleting(null)} title="Delete address?">
        {deleting ? (
          <>
            <div className="space-y-1.5">
              <p className="text-meta font-strong uppercase tracking-wider text-danger">Remove saved address</p>
              <p className="text-h5 text-fg">“{deleting.label}”</p>
              <p className="text-caption font-text text-muted">
                {deleting.line1}, {deleting.city} {deleting.postcode}, United Kingdom.
              </p>
            </div>
            <Notice title="Historical records preserved">
              <p>
                Deleting this address removes it from your Address Book only. All past orders, delivery notes and VAT invoices keep their
                original address snapshots.
              </p>
            </Notice>
            <ActionPair>
              <button type="button" onClick={() => setDeleting(null)} className={buttonClass({ variant: 'outline', size: 'sm', block: true })}>
                Keep Address
              </button>
              <button
                type="button"
                onClick={() => {
                  setLocal(list.filter((a) => a.id !== deleting.id));
                  flash('Address deleted');
                  setDeleting(null);
                }}
                className={buttonClass({ variant: 'danger', size: 'sm', block: true })}
              >
                Delete Address
              </button>
            </ActionPair>
          </>
        ) : null}
      </AccountDialog>
    </div>
  );
}

const CATEGORIES = ['Delivery & Tracking', 'Returns & Refunds', 'Quotations', 'Billing & Invoices', 'Technical / Product Advice'].map((c) => ({
  value: c,
  label: c,
}));
const isClosed = (ticket) => ticket.status === 'RESOLVED' || ticket.status === 'CLOSED';

/** Screen 066: create a support ticket. */
function NewTicket({ onCancel, onCreated }) {
  const fileId = useId();
  const { data: orders } = useResource(() => accountService.listOrders(), []);
  const { data: quotes } = useResource(() => accountService.listQuotations(), []);
  const { data: returns } = useResource(() => accountService.listReturns(), []);
  const [category, setCategory] = useState(CATEGORIES[0].value);
  const [linked, setLinked] = useState('');
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState(false);
  const [error, setError] = useState(false);

  const links = [
    { value: '', label: 'None' },
    ...(orders ?? []).slice(0, 4).map((o) => ({ value: o.id, label: `Order · ${o.id} (${formatDate(o.date)})` })),
    ...(quotes ?? []).slice(0, 3).map((q) => ({ value: q.id, label: `Quotation · ${q.id} (${formatDate(q.createdAt)})` })),
    ...(returns ?? []).map((r) => ({ value: r.id, label: `Return · ${r.id} (${formatDate(r.createdAt)})` })),
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <BackBar onClick={onCancel} label="Back to Support Tickets">
        <StatusBadge status="NEW" label="New support ticket" variant="outline" tone="neutral" />
      </BackBar>
      <AccountHeader
        title="Create Support Ticket"
        subtitle="Link an order, quotation or refund if relevant, and attach permitted files (JPG, PNG, PDF up to 10 MB)."
      />
      {error ? (
        <Notice tone="danger" role="alert">
          Please enter a subject and message before submitting your support ticket.
        </Notice>
      ) : null}
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          const form = new FormData(e.currentTarget);
          const ok = String(form.get('subject') || '').trim() && String(form.get('message') || '').trim();
          setError(!ok);
          if (ok) onCreated();
        }}
        className="animate-appear space-y-5 rounded-lg border border-border bg-surface p-5 sm:p-8"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="tk-category" label="Category">
            <Select id="tk-category" value={category} onChange={(e) => setCategory(e.target.value)} options={CATEGORIES} />
          </Field>
          <Field id="tk-link" label="Linked Order / Quote / Refund (Optional)">
            <Select id="tk-link" value={linked} onChange={(e) => setLinked(e.target.value)} options={links} />
          </Field>
        </div>
        <Field id="tk-subject" label="Subject">
          <input id="tk-subject" name="subject" placeholder="Brief summary of your enquiry" className={inputClass} />
        </Field>
        <Field id="tk-message" label="Message">
          <textarea id="tk-message" name="message" rows={4} placeholder="Describe how our UK team can help…" className={textareaClass} />
        </Field>
        <div className="space-y-2">
          <p className="text-label text-fg">Permitted Attachments (JPG, PNG or PDF · max 10 MB)</p>
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border-2 border-dashed border-border bg-panel p-5">
            <p className="text-caption font-text text-muted">{file ? `Attached: ${file.name}` : 'No file attached. Securely scanned on upload.'}</p>
            <label htmlFor={fileId} className={buttonClass({ variant: 'outline', size: 'sm', className: 'cursor-pointer' })}>
              <UploadIcon />
              Select File
            </label>
            <input
              id={fileId}
              type="file"
              accept=".jpg,.jpeg,.png,.pdf"
              className="sr-only"
              onChange={(e) => {
                const picked = e.target.files?.[0] ?? null;
                const tooBig = picked && picked.size > 10 * 1024 * 1024;
                setFileError(Boolean(tooBig));
                setFile(tooBig ? null : picked);
              }}
            />
          </div>
          {fileError ? (
            <p role="alert" className="text-meta font-strong text-danger">
              Unsupported file type or size over 10 MB. Please retry with JPG, PNG or PDF.
            </p>
          ) : null}
        </div>
        <div className="flex justify-end gap-3 border-t border-border pt-4">
          <button type="button" onClick={onCancel} className={buttonClass({ variant: 'outline' })}>
            Cancel
          </button>
          <button type="submit" className={buttonClass({ variant: 'yellow' })}>
            Submit Ticket
          </button>
        </div>
      </form>
    </div>
  );
}

/** Screens 065 (ticket listing) and 066 (create ticket). */
export function SupportListView() {
  const { data: tickets } = useResource(() => accountService.listTickets(), []);
  const { flash } = useShop();
  const [creating, setCreating] = useState(false);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');

  useLayoutEffect(() => () => setCreating(false), []);

  if (creating) {
    return (
      <NewTicket
        onCancel={() => setCreating(false)}
        onCreated={() => {
          flash('Support ticket created. Our team replies within 1 business day.');
          setCreating(false);
        }}
      />
    );
  }

  const q = query.trim().toLowerCase();
  const rows = (tickets ?? []).filter(
    (t) =>
      (status === 'all' || (status === 'closed') === isClosed(t)) &&
      (!q || t.id.toLowerCase().includes(q) || t.subject.toLowerCase().includes(q)),
  );

  return (
    <div className="space-y-6">
      <AccountHeader
        title="Support Tickets"
        subtitle="Your own-account support conversations with BBEW Customer Care."
        actions={
          <button type="button" onClick={() => setCreating(true)} className={buttonClass({ variant: 'yellow', size: 'sm' })}>
            Create Support Ticket
          </button>
        }
      />

      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-surface p-4">
        <label className="relative min-w-0 flex-1 basis-56">
          <span className="sr-only">Search tickets</span>
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ticket ref or subject…"
            className={cn(inputClass, 'pl-11')}
          />
        </label>
        <Select
          variant="toolbar"
          aria-label="Filter by status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          options={[
            { value: 'all', label: 'All Statuses' },
            { value: 'open', label: 'Open' },
            { value: 'closed', label: 'Closed' },
          ]}
        />
      </div>

      <AnimatedSwap swapKey={`${status}-${q}`}>
        {tickets !== undefined && rows.length === 0 ? (
          <EmptyState icon={LifeBuoyIcon} title="No support tickets" description="No support tickets match your filter." />
        ) : (
          <div className="relative overflow-x-auto rounded-lg border border-border bg-surface">
            <table className="w-full border-collapse text-left text-caption font-text">
              <thead className="border-b border-border bg-panel text-meta font-strong uppercase tracking-wider text-muted">
                <tr>
                  <th scope="col" className="px-5 py-3.5">Ticket Ref</th>
                  <th scope="col" className="px-4 py-3.5">Subject</th>
                  <th scope="col" className="px-4 py-3.5">Category</th>
                  <th scope="col" className="px-4 py-3.5">Status</th>
                  <th scope="col" className="px-4 py-3.5">Last Update</th>
                  <th scope="col" className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((t) => {
                  const closed = isClosed(t);
                  return (
                    <tr key={t.id} className="hover:bg-panel">
                      <td className="whitespace-nowrap px-5 py-4 font-strong text-fg">{t.id}</td>
                      <td className="min-w-56 px-4 py-4 font-medium text-fg">{t.subject}</td>
                      <td className="px-4 py-4 text-muted">{t.category}</td>
                      <td className="px-4 py-4">
                        <StatusBadge status={t.status} label={closed ? 'Closed' : 'Open'} tone={closed ? 'success' : 'active'} variant="outline" />
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-muted">{formatDate(t.updatedAt)}</td>
                      <td className="whitespace-nowrap px-5 py-4 text-right">
                        <Link
                          href={`/account/support/view?id=${t.id}`}
                          className={buttonClass({ variant: closed ? 'outline' : 'yellow', size: 'sm' })}
                        >
                          {closed ? 'View Archive' : 'Open Thread'}
                          <span className="sr-only"> {t.id}</span>
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </AnimatedSwap>
    </div>
  );
}

/** Screens 067 (conversation) and 068 (attachment preview). */
export function SupportDetailView() {
  const params = useSearchParams();
  const id = params.get('id') || 'SUP-2026-0814';
  const { data: ticket } = useResource(() => accountService.getTicket(id), [id]);
  const { flash } = useShop();
  const replyId = useId();
  const [preview, setPreview] = useState(null); // { attachment, message }
  const [downloading, setDownloading] = useState(false);
  const [replyError, setReplyError] = useState(false);
  const [closed, setClosed] = useState(false);

  useLayoutEffect(
    () => () => {
      setPreview(null);
      setDownloading(false);
      setReplyError(false);
    },
    [],
  );

  if (ticket === undefined) return <div className="h-64 animate-pulse rounded-lg bg-panel" />;
  if (!ticket) {
    return (
      <div className="space-y-6">
        <BackBar href="/account/support" label="Back to Support" />
        <EmptyState icon={LifeBuoyIcon} title="Ticket not found" description={`We couldn’t find ${id} on this account.`} />
      </div>
    );
  }

  const isDone = closed || isClosed(ticket);

  if (preview) {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <BackBar
          onClick={() => {
            setPreview(null);
            setDownloading(false);
          }}
          label="Back to Conversation"
        >
          <StatusBadge status="SECURE" label="Secure owner access" variant="outline" tone="neutral" />
          <button type="button" onClick={() => setDownloading(true)} className={buttonClass({ variant: 'dark', size: 'sm' })}>
            <DownloadIcon />
            Download Original
          </button>
        </BackBar>
        {downloading ? (
          <Notice tone="plain" role="status">
            Preparing a secure download for <strong className="font-strong">{preview.attachment.name}</strong>.
          </Notice>
        ) : null}
        <div className="animate-appear space-y-6 rounded-lg border border-border bg-surface p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
            <div className="min-w-0">
              <h1 className="text-h5 text-fg">
                Ticket {ticket.id} · Uploaded by {preview.message.author}
              </h1>
              <p className="text-meta font-strong text-muted">
                Uploaded {formatDateTime(preview.message.sentAt)} · {preview.attachment.name} · {preview.attachment.size}
              </p>
            </div>
            <span className="text-meta font-strong text-muted">Restricted to authorised account owner</span>
          </div>
          <div className="flex items-center justify-center rounded-lg border border-border bg-panel p-4 sm:p-8">
            <ImagePlaceholder icon={ImageIcon} label={preview.attachment.name} className="aspect-video w-full max-w-xl rounded-lg border border-border bg-surface" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <BackBar href="/account/support" label="Back to Support">
        <StatusBadge status={ticket.status} label={isDone ? 'Closed' : 'Open'} tone={isDone ? 'success' : 'active'} variant="outline" />
        {!isDone ? (
          <button
            type="button"
            onClick={() => {
              setClosed(true);
              flash('Ticket closed');
            }}
            className={buttonClass({ variant: 'outline', size: 'sm' })}
          >
            Close Ticket
          </button>
        ) : null}
      </BackBar>
      <div className="animate-appear space-y-1">
        <h1 className="text-h3 text-fg">{ticket.subject}</h1>
        <p className="text-caption font-text text-muted">
          Category: {ticket.category} · Opened {formatDate(ticket.createdAt)} · Authorised owner view only
        </p>
      </div>

      <div className="space-y-4">
        {ticket.messages.map((m) => (
          <article key={m.id} className="animate-appear space-y-3 rounded-lg border border-border bg-surface p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-meta font-strong text-muted">
              <strong className="text-fg">
                {m.author} · {m.role === 'STAFF' ? 'BBEW Customer Care' : 'You'}
              </strong>
              <span>{formatDateTime(m.sentAt)}</span>
            </div>
            <p className="text-body font-text text-fg">{m.body}</p>
            {m.attachments.length ? (
              <div className="flex flex-wrap gap-2 pt-1">
                {m.attachments.map((att) => (
                  <button
                    key={att.name}
                    type="button"
                    onClick={() => setPreview({ attachment: att, message: m })}
                    className="pressable inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-panel px-3.5 text-meta font-strong text-fg hover:bg-primary-soft"
                  >
                    <AttachFileIcon className="size-4" />
                    <span>
                      Attachment: {att.name} ({att.size})
                    </span>
                    <span className="underline">Preview</span>
                  </button>
                ))}
              </div>
            ) : null}
          </article>
        ))}
      </div>

      {replyError ? (
        <Notice tone="danger" role="alert">
          Please enter a reply message before sending.
        </Notice>
      ) : null}
      {!isDone ? (
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            const text = String(new FormData(e.currentTarget).get('reply') || '').trim();
            setReplyError(!text);
            if (!text) return;
            e.currentTarget.reset();
            flash('Reply sent to Customer Care');
          }}
          className="animate-appear space-y-4 rounded-lg border border-border bg-surface p-5 sm:p-6"
        >
          <Field id={replyId} label="Reply to Customer Care">
            <textarea id={replyId} name="reply" rows={3} placeholder="Write your reply…" className={textareaClass} />
          </Field>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-meta font-strong text-muted">Permitted attachments: JPG, PNG, PDF (max 10 MB)</span>
            <button type="submit" className={buttonClass({ variant: 'yellow', size: 'sm' })}>
              Send Reply
            </button>
          </div>
        </form>
      ) : null}
    </div>
  );
}
