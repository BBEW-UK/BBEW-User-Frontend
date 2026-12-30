'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import {
  ArrowForwardIcon,
  CheckCircleIcon,
  CreditCardIcon,
  LockIcon,
  PersonIcon,
  StorefrontIcon,
  TruckIcon,
  WorkIcon,
} from '@/components/icons';
import { Breadcrumbs, Field, PageContainer, PageHeader, PreviewBanner, SectionCard, inputClass, textareaClass } from '@/components/shop/PageShell';
import { Badge } from '@/components/ui/Badge';
import { buttonClass } from '@/components/ui/button';
import { NumberCounter } from '@/components/ui/NumberCounter';
import { SlidePanels } from '@/components/ui/SlidePanels';
import { Tabs } from '@/components/ui/Tabs';
import { cn } from '@/lib/cn';
import { formatMoney } from '@/lib/format';
import { useShop } from '@/lib/shop/ShopProvider';
import { useQuote } from '@/lib/shop/useQuote';

const ACCOUNT_MODES = [
  { id: 'guest', label: 'Guest checkout', desc: 'Complete your order without creating an account.', icon: PersonIcon },
  { id: 'personal', label: 'Personal account', desc: 'Signed in as Oliver Bennett — saves order history.', icon: CheckCircleIcon },
  { id: 'trade', label: 'Trade account', desc: 'Bennett Electrical Services Ltd · Tier 2 · PO ref enabled.', icon: WorkIcon },
];

/**
 * Checkout flow (bbew_checkout_account_selection_* and bbew_checkout_payment_confirmation_*).
 * Supports step 1 (account context) and step 2 (delivery, PO ref & payment preview).
 */
export function CheckoutView() {
  const router = useRouter();
  const { basket, catalogue } = useShop();
  const { quote } = useQuote(basket);
  const [step, setStep] = useState(1);
  const [accountMode, setAccountMode] = useState('guest');
  const [deliveryMethod, setDeliveryMethod] = useState('courier');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [poRef, setPoRef] = useState('');
  const [projectRef, setProjectRef] = useState('');
  const [email, setEmail] = useState('oliver.bennett@example.co.uk');
  const [postcode, setPostcode] = useState('B12 0AB');

  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Basket', href: '/basket' }, { label: 'Checkout' }]} />
      <PageHeader
        title="Let’s complete your order."
        subtitle="Preview checkout flow covering account selection, UK delivery, optional PO references and payment."
      />
      <PreviewBanner className="mb-6" text="Checkout preview — no real payment is taken and your basket stays on this device." />

      <div className="mb-6">
        <Tabs
          ariaLabel="Checkout steps"
          variant="underline"
          value={String(step)}
          onChange={(v) => setStep(Number(v))}
          tabs={[
            { value: '1', label: '1. Account selection' },
            { value: '2', label: '2. Delivery & payment' },
          ]}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <SlidePanels index={step - 1} panelKey={`checkout-step-${step}`} className="space-y-6">
          {step === 1 ? (
            <SectionCard title="Choose how to check out" description="Select guest, personal or trade context to preview checkout rules.">
              <div className="grid gap-3 sm:grid-cols-3">
                {ACCOUNT_MODES.map((m) => {
                  const Icon = m.icon;
                  const active = accountMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setAccountMode(m.id)}
                      aria-pressed={active}
                      className={cn(
                        'pressable flex flex-col items-start rounded-2xl border p-4 text-left',
                        active ? 'border-selected bg-primary-soft' : 'border-border bg-surface hover:bg-surface-hover',
                      )}
                    >
                      <span className="inline-grid size-10 place-items-center rounded-xl bg-panel text-fg">
                        <Icon className="size-5" />
                      </span>
                      <p className="mt-3 text-h5 text-fg">{m.label}</p>
                      <p className="mt-1 text-caption text-muted">{m.desc}</p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                <p className="text-caption text-muted">
                  Already have an account? <Link href="/sign-in" className="font-strong text-fg underline underline-offset-4">Sign in</Link>
                </p>
                <button type="button" onClick={() => setStep(2)} className={buttonClass({ variant: 'yellow' })}>
                  Continue to delivery &amp; payment
                  <ArrowForwardIcon />
                </button>
              </div>
            </SectionCard>
          ) : (
            <div className="space-y-6">
              <SectionCard title="1. Contact & delivery address">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field id="chk-first" label="First name" required>
                    <input id="chk-first" defaultValue="Oliver" className={inputClass} />
                  </Field>
                  <Field id="chk-last" label="Last name" required>
                    <input id="chk-last" defaultValue="Bennett" className={inputClass} />
                  </Field>
                  <Field id="chk-email" label="Email address" required>
                    <input id="chk-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
                  </Field>
                  <Field id="chk-phone" label="Phone number" required>
                    <input id="chk-phone" type="tel" defaultValue="07700 900412" className={inputClass} />
                  </Field>
                  <Field id="chk-addr" label="Street address" required className="sm:col-span-2">
                    <input id="chk-addr" defaultValue="14 Maple Road" className={inputClass} />
                  </Field>
                  <Field id="chk-city" label="Town / City" required>
                    <input id="chk-city" defaultValue="Birmingham" className={inputClass} />
                  </Field>
                  <Field id="chk-postcode" label="UK postcode" required>
                    <input id="chk-postcode" value={postcode} onChange={(e) => setPostcode(e.target.value)} className={inputClass} />
                  </Field>
                </div>
              </SectionCard>

              {accountMode === 'trade' ? (
                <SectionCard title="PO & project reference (screen 098)" description="Shown on your trade VAT invoice and delivery note.">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field id="chk-po" label="Purchase Order (PO) number">
                      <input id="chk-po" value={poRef} onChange={(e) => setPoRef(e.target.value)} placeholder="e.g. PO-CAM-4412" className={inputClass} />
                    </Field>
                    <Field id="chk-proj" label="Project / Site reference">
                      <input id="chk-proj" value={projectRef} onChange={(e) => setProjectRef(e.target.value)} placeholder="e.g. Camden Fit-Out Phase 2" className={inputClass} />
                    </Field>
                    <Field id="chk-notes" label="Delivery instructions" className="sm:col-span-2">
                      <textarea id="chk-notes" rows={2} placeholder="Gate code, contact on site, hi-vis requirements…" className={textareaClass} />
                    </Field>
                  </div>
                </SectionCard>
              ) : null}

              <SectionCard title="2. Delivery options">
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    { id: 'courier', title: 'UK mainland courier', desc: 'Estimated 1–2 working days', price: '£4.95 Excl. VAT', icon: TruckIcon },
                    { id: 'counter', title: 'Trade counter collection', desc: 'Birmingham warehouse pickup', price: 'Free', icon: StorefrontIcon },
                  ].map((opt) => {
                    const Icon = opt.icon;
                    const active = deliveryMethod === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDeliveryMethod(opt.id)}
                        aria-pressed={active}
                        className={cn(
                          'pressable flex items-start gap-3 rounded-2xl border p-4 text-left',
                          active ? 'border-selected bg-primary-soft' : 'border-border bg-surface hover:bg-surface-hover',
                        )}
                      >
                        <Icon className="mt-0.5 size-5 shrink-0 text-fg" />
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-h5 text-fg">{opt.title}</span>
                            <Badge tone={active ? 'primary' : 'neutral'}>{opt.price}</Badge>
                          </div>
                          <p className="mt-1 text-caption text-muted">{opt.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </SectionCard>

              <SectionCard title="3. Payment method">
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    aria-pressed={paymentMethod === 'card'}
                    className={cn(
                      'pressable flex w-full items-center gap-3 rounded-xl border p-4 text-left',
                      paymentMethod === 'card' ? 'border-selected bg-primary-soft' : 'border-border bg-surface',
                    )}
                  >
                    <CreditCardIcon className="size-5 text-fg" />
                    <div>
                      <p className="text-h5 text-fg">Debit or credit card (preview)</p>
                      <p className="text-caption text-muted">Visa, Mastercard, Apple Pay</p>
                    </div>
                  </button>
                  {accountMode === 'trade' ? (
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('account')}
                      aria-pressed={paymentMethod === 'account'}
                      className={cn(
                        'pressable flex w-full items-center gap-3 rounded-xl border p-4 text-left',
                        paymentMethod === 'account' ? 'border-selected bg-primary-soft' : 'border-border bg-surface',
                      )}
                    >
                      <WorkIcon className="size-5 text-fg" />
                      <div>
                        <p className="text-h5 text-fg">30-day Trade Credit Account</p>
                        <p className="text-caption text-muted">Available credit: £7,585.00 Excl. VAT</p>
                      </div>
                    </button>
                  ) : null}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                  <button type="button" onClick={() => setStep(1)} className={buttonClass({ variant: 'outline' })}>
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => router.push('/checkout/confirmation')}
                    className={buttonClass({ variant: 'yellow' })}
                  >
                    <LockIcon />
                    Place preview order
                  </button>
                </div>
              </SectionCard>
            </div>
          )}
          </SlidePanels>
        </div>

        <aside className="lg:col-span-4">
          <div className="sticky top-[calc(var(--header-h)+1.5rem)]">
            <SectionCard title="Basket summary" surface="glass">
              {basket.length === 0 ? (
                <p className="text-body text-muted">Showing illustrative summary. Add products to preview your exact basket.</p>
              ) : (
                <ul className="mb-4 divide-y divide-border text-body">
                  {basket.map((l) => {
                    const p = l.productId ? catalogue?.byId[l.productId] : null;
                    return (
                      <li key={l.key} className="flex justify-between gap-3 py-2">
                        <span className="truncate text-fg">
                          {l.qty} × {p ? p.name : l.custom}
                        </span>
                        <span className="shrink-0 text-muted">{p?.variants[l.variant]?.sku ?? 'Custom'}</span>
                      </li>
                    );
                  })}
                </ul>
              )}
              <dl className="space-y-2 border-t border-border pt-4 text-body">
                <div className="flex justify-between">
                  <dt className="text-muted">Goods Excl. VAT</dt>
                  <dd className="font-strong text-fg"><NumberCounter value={quote?.subtotal ?? '0.00'} format={formatMoney} durationMs={400} /></dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Delivery Excl. VAT</dt>
                  <dd className="font-strong text-fg">{deliveryMethod === 'counter' ? '£0.00' : '£4.95'}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">VAT (20%)</dt>
                  <dd className="font-strong text-fg"><NumberCounter value={quote?.vat ?? '0.00'} format={formatMoney} durationMs={400} /></dd>
                </div>
                <div className="flex justify-between border-t border-border pt-3 text-h4">
                  <dt className="text-fg">Total Incl. VAT</dt>
                  <dd className="text-fg"><NumberCounter value={quote?.total ?? '0.00'} format={formatMoney} durationMs={450} /></dd>
                </div>
              </dl>
            </SectionCard>
          </div>
        </aside>
      </div>
    </PageContainer>
  );
}
