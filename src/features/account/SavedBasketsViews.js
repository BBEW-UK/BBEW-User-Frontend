'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useId, useLayoutEffect, useState } from 'react';

import { BookmarkIcon, ContentPasteIcon, SearchIcon } from '@/components/icons';
import { EmptyState, Field, inputClass } from '@/components/shop/PageShell';
import { StatusBadge } from '@/components/shop/StatusBadge';
import { buttonClass } from '@/components/ui/button';
import { AnimatedSwap } from '@/components/ui/MotionPrimitives';
import { Select } from '@/components/ui/Select';
import { cn } from '@/lib/cn';
import { formatDate, formatMoney } from '@/lib/format';
import { useResource } from '@/lib/hooks/useResource';
import { accountService } from '@/lib/services/account';
import { useShop } from '@/lib/shop/ShopProvider';
import { useQuote } from '@/lib/shop/useQuote';

import { AccountDialog, AccountHeader, ActionPair, BackBar, FlowCard, ItemThumb, Notice, Panel, Row } from './ui';

const units = (basket) => basket.items.reduce((sum, item) => sum + item.qty, 0);
const summary = (basket) => `${basket.items.length} distinct products · ${units(basket)} units`;

/**
 * Rename (045), duplicate (046) and delete (047) dialogs for a saved basket.
 *
 * @param {{ action: { type: 'rename' | 'duplicate' | 'delete', basket: any } | null, onClose: () => void,
 *   onDone: (action: { type: string, basket: any, name?: string }) => void }} props
 */
function BasketActionDialog({ action, onClose, onDone }) {
  const { count } = useShop();
  const inputId = useId();
  const [error, setError] = useState(false);
  const basket = action?.basket;
  const titles = { rename: 'Rename Saved Basket', duplicate: 'Duplicate Saved Basket', delete: 'Delete Saved Basket?' };

  function submit(event) {
    event.preventDefault();
    const name = String(new FormData(event.currentTarget).get('name') || '').trim();
    if (name.length < 2) {
      setError(true);
      return;
    }
    setError(false);
    onDone({ ...action, name });
  }

  const close = () => {
    setError(false);
    onClose();
  };

  return (
    <AccountDialog open={Boolean(action)} onClose={close} title={action ? titles[action.type] : ''}>
      {basket && action.type === 'delete' ? (
        <>
          <div className="space-y-1.5">
            <p className="text-meta font-strong uppercase tracking-wider text-danger">Permanent removal</p>
            <p className="text-caption font-text text-muted">
              You are about to remove <strong className="font-strong text-fg">{basket.name}</strong> ({summary(basket)} · updated{' '}
              {formatDate(basket.updatedAt)}).
            </p>
          </div>
          <Notice title="What stays untouched:">
            <p>
              Deleting a saved basket will <strong className="font-strong text-fg">not</strong> affect your active shopping basket ({count}{' '}
              {count === 1 ? 'item' : 'items'}) or any past orders and invoices.
            </p>
          </Notice>
          <ActionPair>
            <button type="button" onClick={close} className={buttonClass({ variant: 'outline', size: 'sm', block: true })}>
              Keep Basket
            </button>
            <button type="button" onClick={() => onDone(action)} className={buttonClass({ variant: 'danger', size: 'sm', block: true })}>
              Delete Saved Basket
            </button>
          </ActionPair>
        </>
      ) : basket ? (
        <>
          <p className="text-caption font-text text-muted">
            {action.type === 'rename' ? (
              <>
                Update the name for <strong className="font-strong text-fg">{basket.name}</strong>.
              </>
            ) : (
              <>
                Create an independent copy of <strong className="font-strong text-fg">{basket.name}</strong> ({summary(basket)}).
              </>
            )}
          </p>
          {error ? (
            <Notice tone="danger" role="alert">
              Please enter a basket name (at least 2 characters).
            </Notice>
          ) : null}
          <form noValidate onSubmit={submit} className="space-y-4">
            <Field id={inputId} label="New Basket Name">
              <input
                id={inputId}
                name="name"
                defaultValue={action.type === 'duplicate' ? `${basket.name} (Copy)` : basket.name}
                className={inputClass}
                autoComplete="off"
              />
            </Field>
            {action.type === 'duplicate' ? (
              <Notice>The copy keeps all saved SKUs and quantities. Live stock and UK VAT are checked when you restore either basket.</Notice>
            ) : null}
            <ActionPair>
              <button type="button" onClick={close} className={buttonClass({ variant: 'outline', size: 'sm', block: true })}>
                Cancel
              </button>
              <button type="submit" className={buttonClass({ variant: 'yellow', size: 'sm', block: true })}>
                {action.type === 'rename' ? 'Save Name' : 'Create Duplicate'}
              </button>
            </ActionPair>
          </form>
        </>
      ) : null}
    </AccountDialog>
  );
}

/** Applies a finished rename, duplicate or delete to a local copy of the list. */
function applyAction(list, { type, basket, name }) {
  if (type === 'rename') return list.map((b) => (b.id === basket.id ? { ...b, name } : b));
  if (type === 'duplicate') return [{ ...basket, id: `${basket.id}-copy-${list.length}`, name }, ...list];
  return list.filter((b) => b.id !== basket.id);
}

const DONE_MESSAGE = { rename: 'Saved basket renamed', duplicate: 'Saved basket duplicated', delete: 'Saved basket deleted' };

/** Screens 043 and 091: saved baskets / trade purchasing lists. */
export function SavedBasketsListView({ basePath = '/account/saved-baskets', title = 'Saved Baskets' }) {
  const { data } = useResource(() => accountService.listSavedBaskets(), []);
  const { flash } = useShop();
  const [local, setLocal] = useState(null);
  const [action, setAction] = useState(null);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('updated');

  useLayoutEffect(() => () => setAction(null), []);

  const list = local ?? data;
  const q = query.trim().toLowerCase();
  const shown = (list ?? [])
    .filter((b) => !q || b.name.toLowerCase().includes(q))
    .sort((a, b) =>
      sort === 'value' ? Number(b.totalIncVat) - Number(a.totalIncVat) : Date.parse(b.updatedAt) - Date.parse(a.updatedAt),
    );

  return (
    <div className="space-y-6">
      <AccountHeader
        title={title}
        subtitle="Reuse saved product lists. Live stock, prices and UK VAT are re-validated before restoring (no guaranteed saved price)."
      />

      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-surface p-4">
        <label className="relative min-w-0 flex-1 basis-56">
          <span className="sr-only">Search saved baskets</span>
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search saved baskets…"
            className={cn(inputClass, 'pl-11')}
          />
        </label>
        <Select
          variant="toolbar"
          aria-label="Sort saved baskets"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          options={[
            { value: 'updated', label: 'Recently Updated' },
            { value: 'value', label: 'Highest Last Value' },
          ]}
        />
      </div>

      <AnimatedSwap swapKey={`${sort}-${q}`}>
        {list !== undefined && shown.length === 0 ? (
          <EmptyState icon={BookmarkIcon} title="No saved baskets" description="Save a basket from the basket page to reuse it here." />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {shown.map((b) => (
              <article key={b.id} className="animate-appear space-y-4 rounded-lg border border-border bg-surface p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="text-h5 text-fg">{b.name}</h2>
                    <p className="text-meta font-strong text-muted">
                      Updated {formatDate(b.updatedAt)} · {summary(b)}
                    </p>
                  </div>
                  <p className="shrink-0 text-right">
                    <span className="block text-h5 text-fg">{formatMoney(b.totalIncVat)}</span>
                    <span className="block text-meta font-strong text-muted">Incl. VAT</span>
                  </p>
                </div>
                <div className="flex gap-2">
                  {b.items.slice(0, 4).map((item) => (
                    <ItemThumb key={item.sku} productId={item.productId} size="md" />
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 border-t border-border pt-4">
                  <Link href={`${basePath}/view?id=${b.id}&step=validate`} className={buttonClass({ variant: 'yellow', size: 'sm' })}>
                    Restore<span className="sr-only"> {b.name}</span>
                  </Link>
                  <Link href={`${basePath}/view?id=${b.id}`} className={buttonClass({ variant: 'outline', size: 'sm' })}>
                    Open<span className="sr-only"> {b.name}</span>
                  </Link>
                  <button type="button" onClick={() => setAction({ type: 'rename', basket: b })} className={buttonClass({ variant: 'outline', size: 'sm' })}>
                    Rename<span className="sr-only"> {b.name}</span>
                  </button>
                  <button type="button" onClick={() => setAction({ type: 'duplicate', basket: b })} className={buttonClass({ variant: 'outline', size: 'sm' })}>
                    Duplicate<span className="sr-only"> {b.name}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAction({ type: 'delete', basket: b })}
                    className={buttonClass({ variant: 'dangerOutline', size: 'sm' })}
                  >
                    Delete<span className="sr-only"> {b.name}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </AnimatedSwap>

      <BasketActionDialog
        action={action}
        onClose={() => setAction(null)}
        onDone={(done) => {
          setLocal(applyAction(list ?? [], done));
          flash(DONE_MESSAGE[done.type]);
          setAction(null);
        }}
      />
    </div>
  );
}

/** Screens 044 (saved basket), 048 (live stock and price check) and 049 (merge or replace). */
export function SavedBasketDetailView({ basePath = '/account/saved-baskets' }) {
  const params = useSearchParams();
  const router = useRouter();
  const id = params.get('id') || 'sb-kitchen-downlights';
  const { data } = useResource(() => accountService.getSavedBasket(id), [id]);
  const { basket: active, count, addMany, clear, flash } = useShop();
  const [local, setLocal] = useState(null);
  const [action, setAction] = useState(null);
  const [step, setStep] = useState(params.get('step') === 'validate' ? 'validate' : 'details');
  const [mode, setMode] = useState('merge');

  useLayoutEffect(
    () => () => {
      setAction(null);
      setStep('details');
    },
    [],
  );

  const basket = local ?? data;
  const lines = (basket?.items ?? []).map((i) => ({ productId: i.productId, variant: i.variant, qty: i.qty }));
  const { quote: live } = useQuote(lines);
  const activeLines = active.filter((l) => !l.custom).map((l) => ({ productId: l.productId, variant: l.variant, qty: l.qty }));
  const { quote: activeQuote } = useQuote(activeLines);

  if (basket === undefined) return <div className="h-64 animate-pulse rounded-lg bg-panel" />;
  if (!basket) {
    return (
      <div className="space-y-6">
        <BackBar href={basePath} label="Saved Baskets" />
        <EmptyState icon={BookmarkIcon} title="Saved basket not found" />
      </div>
    );
  }

  const restore = (how) => {
    if (how === 'replace') clear();
    addMany(lines);
    flash(how === 'replace' ? `Basket replaced with ${basket.name}` : `${basket.name} added to your basket`);
    router.push('/basket');
  };
  const priceChanges = live ? basket.items.filter((item, i) => live.lines[i] && live.lines[i].unit.excVat !== item.unitExcVat).length : 0;

  const dialog = (
    <BasketActionDialog
      action={action}
      onClose={() => setAction(null)}
      onDone={(done) => {
        flash(DONE_MESSAGE[done.type]);
        setAction(null);
        if (done.type === 'rename') setLocal({ ...basket, name: done.name });
        else router.push(basePath);
      }}
    />
  );

  if (step === 'merge') {
    return (
      <div className="space-y-6">
        <BackBar onClick={() => setStep('validate')} label="Back to Validation" />
        <FlowCard className="max-w-xl">
          <div className="space-y-1">
            <p className="text-meta font-strong uppercase tracking-wider text-muted">Step 2 of 2 · Active basket conflict</p>
            <h1 className="text-h3 text-fg">Merge or Replace Active Basket?</h1>
            <p className="text-caption font-text text-muted">
              Your active shopping basket currently contains{' '}
              <strong className="font-strong text-fg">
                {count} {count === 1 ? 'item' : 'items'}
                {activeQuote ? ` (${formatMoney(activeQuote.total)} Incl. VAT)` : ''}
              </strong>
              . Choose how to restore <strong className="font-strong text-fg">{basket.name}</strong> ({basket.items.length} products
              {live ? ` · ${formatMoney(live.total)} Incl. VAT` : ''}).
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              restore(mode);
            }}
            className="space-y-4"
          >
            <fieldset className="space-y-4">
              <legend className="sr-only">How to restore the saved basket</legend>
              {[
                {
                  value: 'merge',
                  title: 'Merge with Existing Basket',
                  text: `Keeps your ${count} active items and adds the ${basket.items.length} validated products from ${basket.name} (quantities combine for matching SKUs).`,
                  recommended: true,
                },
                {
                  value: 'replace',
                  title: 'Replace Existing Basket',
                  text: `Clears the ${count} active items and replaces your basket with ${basket.name} only.`,
                },
              ].map((option) => (
                <label
                  key={option.value}
                  className={cn(
                    'block cursor-pointer space-y-1 rounded-lg bg-surface p-5',
                    mode === option.value ? 'border-2 border-selected' : 'border border-border hover:bg-panel',
                  )}
                >
                  <span className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-2.5 text-h5 text-fg">
                      <input
                        type="radio"
                        name="restore-mode"
                        value={option.value}
                        checked={mode === option.value}
                        onChange={() => setMode(option.value)}
                        className="size-4 accent-ink"
                      />
                      {option.title}
                    </span>
                    {option.recommended ? <StatusBadge status="RECOMMENDED" label="Recommended" tone="active" /> : null}
                  </span>
                  <span className="block pl-6.5 text-caption font-text text-muted">{option.text}</span>
                </label>
              ))}
            </fieldset>
            <ActionPair>
              <button type="button" onClick={() => setStep('validate')} className={buttonClass({ variant: 'outline', block: true })}>
                Back
              </button>
              <button type="submit" className={buttonClass({ variant: 'yellow', block: true })}>
                Confirm &amp; Open Basket
              </button>
            </ActionPair>
          </form>
        </FlowCard>
      </div>
    );
  }

  if (step === 'validate') {
    return (
      <div className="mx-auto max-w-5xl space-y-6">
        <BackBar onClick={() => setStep('details')} label="Back to Saved Basket" />
        <AccountHeader
          eyebrow="Step 1 of 2 · Live stock and price check"
          title={`Validate “${basket.name}”`}
          subtitle="Saved basket prices are not guaranteed. Live stock, current unit prices and 20% UK VAT are shown below."
          actions={
            live ? (
              <StatusBadge
                status="PRICE_CHANGED"
                tone={priceChanges ? 'active' : 'success'}
                label={priceChanges ? `${priceChanges} price ${priceChanges === 1 ? 'update' : 'updates'} detected` : 'No price changes'}
              />
            ) : null
          }
        />

        <ul className="animate-appear divide-y divide-border rounded-lg border border-border bg-surface">
          {basket.items.map((item, i) => {
            const now = live?.lines[i];
            const changed = now && now.unit.excVat !== item.unitExcVat;
            return (
              <li key={item.sku} className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
                <div className="flex min-w-0 items-center gap-4">
                  <ItemThumb productId={item.productId} />
                  <div className="min-w-0">
                    <p className="text-h5 text-fg">
                      {item.name} — {item.variantLabel}
                    </p>
                    <p className="text-meta font-strong text-muted">
                      SKU: {item.sku} · Requested Qty: {item.qty} ·{' '}
                      <StatusBadge status={item.status === 'PRICE_CHANGED' ? 'IN_STOCK' : item.status} className="align-middle" />
                    </p>
                    <p className="mt-1 text-meta font-strong text-muted">
                      Saved unit price: {formatMoney(item.unitExcVat)} Excl. VAT → Live unit price:{' '}
                      <strong className="text-fg">{now ? `${formatMoney(now.unit.excVat)} Excl. VAT` : '…'}</strong>
                      {now ? (changed ? ' (Updated)' : ' (Unchanged)') : ''}
                    </p>
                  </div>
                </div>
                <p className="text-right">
                  <span className="block text-h5 text-fg">{now ? formatMoney(now.total.excVat) : '—'}</span>
                  <span className="block text-meta font-strong text-muted">
                    Excl. VAT{now ? ` (${formatMoney(now.total.incVat)} Incl. VAT)` : ''}
                  </span>
                </p>
              </li>
            );
          })}
        </ul>

        <div className="animate-appear flex flex-wrap items-center justify-between gap-6 rounded-lg border border-border bg-surface p-5 sm:p-6">
          <div className="space-y-1 text-caption font-text text-muted">
            <p>
              Previous saved total (Incl. VAT): <strong className="font-strong text-fg">{formatMoney(basket.totalIncVat)}</strong>
            </p>
            {live ? (
              <>
                <p>
                  Updated live subtotal (Excl. VAT): <strong className="font-strong text-fg">{formatMoney(live.subtotal)}</strong> · UK VAT
                  (20%): <strong className="font-strong text-fg">{formatMoney(live.vat)}</strong>
                </p>
                <p className="text-h5 text-fg">Live validated total (Incl. VAT): {formatMoney(live.total)}</p>
              </>
            ) : null}
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => setStep('details')} className={buttonClass({ variant: 'outline' })}>
              Cancel
            </button>
            <button
              type="button"
              disabled={!live}
              onClick={() => (count > 0 ? setStep('merge') : restore('merge'))}
              className={buttonClass({ variant: 'yellow' })}
            >
              {count > 0 ? 'Continue to Merge or Replace' : 'Restore to Basket'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <BackBar href={basePath} label="Saved Baskets">
        <button type="button" onClick={() => setStep('validate')} className={buttonClass({ variant: 'yellow', size: 'sm' })}>
          Validate &amp; Restore
        </button>
      </BackBar>
      <AccountHeader
        title={basket.name}
        subtitle={`Saved ${formatDate(basket.updatedAt)} · ${summary(basket)} · Prices re-validated at restore`}
        actions={
          <>
            <button type="button" onClick={() => setAction({ type: 'rename', basket })} className={buttonClass({ variant: 'outline', size: 'sm' })}>
              Rename
            </button>
            <button type="button" onClick={() => setAction({ type: 'duplicate', basket })} className={buttonClass({ variant: 'outline', size: 'sm' })}>
              Duplicate
            </button>
            <Link href="/account/quotations/new" className={buttonClass({ variant: 'outline', size: 'sm' })}>
              Request Quotation
            </Link>
            <button
              type="button"
              onClick={() => setAction({ type: 'delete', basket })}
              className={buttonClass({ variant: 'dangerOutline', size: 'sm' })}
            >
              Delete
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <ul className="animate-appear divide-y divide-border rounded-lg border border-border bg-surface lg:col-span-8">
          {basket.items.map((item) => (
            <li key={item.sku} className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div className="flex min-w-0 items-center gap-4">
                <ItemThumb productId={item.productId} />
                <div className="min-w-0">
                  <p className="text-h5 text-fg">{item.name}</p>
                  <p className="text-meta font-strong text-muted">
                    SKU: {item.sku} · {item.variantLabel} · Qty: {item.qty}
                  </p>
                </div>
              </div>
              <p className="text-right">
                <span className="block text-h5 text-fg">{formatMoney(item.lineExcVat)}</span>
                <span className="block text-meta font-strong text-muted">Excl. VAT</span>
              </p>
            </li>
          ))}
        </ul>

        <Panel as="aside" title="Last Calculated Summary" className="lg:col-span-4">
          <dl className="space-y-2">
            <Row label="Net Total (Excl. VAT)">{formatMoney(basket.subtotalExcVat)}</Row>
            <Row label="Last Total (Incl. VAT)" tone="total" divider>
              {formatMoney(basket.totalIncVat)}
            </Row>
          </dl>
          <p className="text-meta font-strong text-muted">
            Saved baskets do not lock prices or reserve stock. Validate live availability and pricing before restoring.
          </p>
          <button type="button" onClick={() => setStep('validate')} className={buttonClass({ variant: 'yellow', block: true })}>
            Validate &amp; Restore to Basket
          </button>
        </Panel>
      </div>
      {dialog}
    </div>
  );
}

/** Screen 050: saved quick orders. */
export function SavedQuickOrdersView() {
  const { data } = useResource(() => accountService.listSavedQuickOrders(), []);
  const { openDialog } = useShop();
  const [removed, setRemoved] = useState([]);
  const [notice, setNotice] = useState(false);
  useLayoutEffect(() => () => setNotice(false), []);

  const lists = (data ?? []).filter((list) => !removed.includes(list.id));

  return (
    <div className="space-y-6">
      <AccountHeader
        title="Saved Quick Orders"
        subtitle="Load saved SKU lists straight into Quick Order. Bulk Order stays direct-to-basket and does not create Quick Order lists."
        actions={
          <Link href="/quick-order" className={buttonClass({ variant: 'outline', size: 'sm' })}>
            <ContentPasteIcon />
            Open Quick Order
          </Link>
        }
      />
      {notice ? (
        <Notice tone="plain" role="status">
          Saved Quick Order list removed.
        </Notice>
      ) : null}

      {data !== undefined && lists.length === 0 ? (
        <EmptyState icon={ContentPasteIcon} title="No saved quick orders" description="Save a list from Quick Order to reuse it here." />
      ) : (
        <div className="space-y-4">
          {lists.map((list) => {
            const rows = list.codes.split('\n').filter(Boolean);
            const skus = rows.map((row) => row.split(/\s+/)[0]);
            const totalUnits = rows.reduce((sum, row) => sum + (Number(row.match(/x(\d+)/i)?.[1]) || 1), 0);
            const shown = skus.slice(0, 4);
            return (
              <article
                key={list.id}
                className="animate-appear flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-surface p-5 sm:p-6"
              >
                <div className="min-w-0 space-y-1">
                  <h2 className="text-h5 text-fg">{list.name}</h2>
                  <p className="text-meta font-strong text-muted">
                    {skus.length} SKUs · {totalUnits} total units · Last updated {formatDate(list.updatedAt)}
                  </p>
                  <p className="text-caption font-text text-muted">
                    Includes {shown.join(', ')}
                    {skus.length > shown.length ? ` and ${skus.length - shown.length} more SKUs` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openDialog('quick', { text: list.codes })}
                    className={buttonClass({ variant: 'yellow', size: 'sm' })}
                  >
                    Load into Quick Order
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRemoved((ids) => [...ids, list.id]);
                      setNotice(true);
                    }}
                    className={buttonClass({ variant: 'dangerOutline', size: 'sm' })}
                  >
                    Delete<span className="sr-only"> {list.name}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
