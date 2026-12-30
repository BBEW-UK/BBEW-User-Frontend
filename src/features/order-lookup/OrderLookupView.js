'use client';

import Link from 'next/link';
import { useState } from 'react';

import { ErrorIcon, PackageIcon, SearchIcon } from '@/components/icons';
import { Breadcrumbs, Field, PageContainer, PageHeader, PreviewBanner, SectionCard, inputClass } from '@/components/shop/PageShell';
import { StatusBadge } from '@/components/shop/StatusBadge';
import { Timeline } from '@/components/shop/Timeline';
import { buttonClass } from '@/components/ui/button';
import { AnimatedSwap } from '@/components/ui/MotionPrimitives';
import { formatDate, formatMoney } from '@/lib/format';
import { accountService } from '@/lib/services/account';

/**
 * Screens 018 (Guest order lookup), 019 (Tracking result), 020 (Verification error).
 */
export function OrderLookupView() {
  const [orderRef, setOrderRef] = useState('BBEW-2026-48192');
  const [postcode, setPostcode] = useState('SW1A 1AA');
  const [result, setResult] = useState(null);
  const [errorState, setErrorState] = useState(false);

  const handleLookup = async (e) => {
    e.preventDefault();
    const order = await accountService.lookupGuestOrder({ orderRef, postcode });
    if (order) {
      setResult(order);
      setErrorState(false);
    } else {
      setResult(null);
      setErrorState(true);
    }
  };

  return (
    <PageContainer className="max-w-4xl">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Track a guest order' }]} />
      <PageHeader
        title="Track a Guest Order"
        subtitle="Enter your BBEW order reference and delivery postcode to check dispatch progress."
      />

      <SectionCard className="mb-6">
        <PreviewBanner className="mb-5" text="Try sample order BBEW-2026-48192 with postcode SW1A 1AA, or enter any other code to preview the verification error screen." />
        <form onSubmit={handleLookup} className="grid gap-4 sm:grid-cols-12 sm:items-end">
          <Field id="ol-ref" label="Order reference" required className="sm:col-span-5">
            <input id="ol-ref" value={orderRef} onChange={(e) => setOrderRef(e.target.value)} placeholder="BBEW-2026-48192" className={`${inputClass} font-mono`} required />
          </Field>
          <Field id="ol-pc" label="Delivery postcode" required className="sm:col-span-4">
            <input id="ol-pc" value={postcode} onChange={(e) => setPostcode(e.target.value)} placeholder="SW1A 1AA" className={inputClass} required />
          </Field>
          <div className="sm:col-span-3">
            <button type="submit" className={buttonClass({ variant: 'yellow', block: true })}>
              <SearchIcon />
              Track order
            </button>
          </div>
        </form>
      </SectionCard>

      <AnimatedSwap swapKey={errorState ? 'error' : result ? `found-${result.id}` : 'idle'}>
      {errorState ? (
        <SectionCard>
          <div className="flex flex-col items-center py-6 text-center">
            <span className="mb-3 inline-grid size-14 place-items-center rounded-full bg-danger-soft text-danger">
              <ErrorIcon className="size-7" />
            </span>
            <h2 className="text-h2 text-fg">We could not verify those order details</h2>
            <p className="mt-2 max-w-md text-body text-muted">
              Double-check your order reference (starting with BBEW-) and the delivery postcode used at checkout.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setOrderRef('BBEW-2026-48192');
                  setPostcode('SW1A 1AA');
                  setErrorState(false);
                }}
                className={buttonClass({ variant: 'outline', size: 'sm' })}
              >
                Use sample details
              </button>
              <Link href="/contact" className={buttonClass({ variant: 'dark', size: 'sm' })}>Contact counter team</Link>
            </div>
          </div>
        </SectionCard>
      ) : null}

      {result ? (
        <div className="grid gap-6 md:grid-cols-12">
          <SectionCard
            className="md:col-span-7"
            title={`Order ${result.id}`}
            description={`Placed ${formatDate(result.date)} · ${result.courier}`}
          >
            <div className="mb-6 flex flex-wrap gap-2">
              <StatusBadge status={result.orderStatus} prefix="Order" />
              <StatusBadge status={result.paymentStatus} prefix="Payment" />
              <StatusBadge status={result.fulfilmentStatus} prefix="Fulfilment" />
            </div>
            <Timeline steps={result.timeline} />
          </SectionCard>

          <SectionCard className="md:col-span-5" title="Parcel summary">
            <dl className="space-y-3 text-body">
              <div className="flex justify-between">
                <dt className="text-muted">Tracking ref</dt>
                <dd className="font-mono text-fg">{result.trackingRef}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Deliver to</dt>
                <dd className="text-right text-fg">{result.shippingAddress.line1}, {result.shippingAddress.postcode}</dd>
              </div>
              <div className="flex justify-between border-t border-border pt-3">
                <dt className="text-muted">Subtotal Excl. VAT</dt>
                <dd className="font-strong text-fg">{formatMoney(result.subtotalExcVat)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">VAT</dt>
                <dd className="font-strong text-fg">{formatMoney(result.vatAmount)}</dd>
              </div>
              <div className="flex justify-between border-t border-border pt-3 text-h5">
                <dt className="text-fg">Total Incl. VAT</dt>
                <dd className="text-fg">{formatMoney(result.totalIncVat)}</dd>
              </div>
            </dl>
            <div className="mt-5 border-t border-border pt-4">
              <p className="mb-2 flex items-center gap-1.5 text-caption font-strong text-muted">
                <PackageIcon className="size-4" /> Items in shipment
              </p>
              <ul className="space-y-1.5 text-caption text-fg">
                {result.items.map((item) => (
                  <li key={item.sku} className="flex justify-between gap-2">
                    <span>{item.qty} × {item.name} ({item.variantLabel})</span>
                    <span className="font-mono text-muted">{item.sku}</span>
                  </li>
                ))}
              </ul>
            </div>
          </SectionCard>
        </div>
      ) : null}
      </AnimatedSwap>
    </PageContainer>
  );
}
