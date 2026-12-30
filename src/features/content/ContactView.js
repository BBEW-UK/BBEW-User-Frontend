'use client';

import Link from 'next/link';
import { useState } from 'react';

import { CallIcon, CheckCircleIcon, MailIcon, MapPinIcon } from '@/components/icons';
import { Breadcrumbs, Field, PageContainer, PageHeader, PreviewBanner, SectionCard, inputClass, textareaClass } from '@/components/shop/PageShell';
import { buttonClass } from '@/components/ui/button';
import { AnimatedSwap } from '@/components/ui/MotionPrimitives';
import { Select } from '@/components/ui/Select';
import { contentService } from '@/lib/services/content';
import { PHONE } from '@/lib/site';

/** Screens 002 (Contact us) & 003 (Contact confirmation). */
export function ContactView() {
  const [confirmation, setConfirmation] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [requestType, setRequestType] = useState('stock');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setSubmitting(true);
    try {
      const res = await contentService.submitContactEnquiry(Object.fromEntries(data.entries()));
      setConfirmation(res);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatedSwap swapKey={confirmation ? 'confirmed' : 'form'}>
      {confirmation ? (
        <PageContainer className="max-w-2xl">
          <SectionCard bodyClassName="py-12 text-center">
            <span className="mx-auto mb-4 inline-grid size-16 place-items-center rounded-full bg-success-soft text-success">
              <CheckCircleIcon className="size-9" />
            </span>
            <h1 className="text-h1-product text-fg">Enquiry received.</h1>
            <p className="mx-auto mt-3 max-w-md text-body text-muted">
              Thank you, <strong className="text-fg">{confirmation.name}</strong>. Your enquiry reference is <strong className="font-mono text-fg">{confirmation.reference}</strong>. Our counter team will respond shortly.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/products" className={buttonClass({ variant: 'yellow' })}>Browse products</Link>
              <button type="button" onClick={() => setConfirmation(null)} className={buttonClass({ variant: 'outline' })}>
                Send another enquiry
              </button>
            </div>
          </SectionCard>
        </PageContainer>
      ) : (
        <PageContainer>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact us' }]} />
      <PageHeader
        title="Contact Us"
        subtitle="Ask about stock, cable cuts, project quotations or opening a trade account."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <SectionCard title="Send an enquiry" description="Preview form — posts to mock service until backend enquiry endpoint ships (request #4).">
            <PreviewBanner className="mb-5" text="Mock submission mode — enquiries are not transmitted to email while running in preview mode." />
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="ct-first" label="First name" required>
                  <input id="ct-first" name="firstName" required className={inputClass} />
                </Field>
                <Field id="ct-last" label="Last name" required>
                  <input id="ct-last" name="lastName" required className={inputClass} />
                </Field>
                <Field id="ct-email" label="Email address" required>
                  <input id="ct-email" name="email" type="email" required className={inputClass} />
                </Field>
                <Field id="ct-phone" label="Phone number">
                  <input id="ct-phone" name="phone" type="tel" className={inputClass} />
                </Field>
              </div>
              <Field id="ct-company" label="Business name (optional)">
                <input id="ct-company" name="businessName" className={inputClass} />
              </Field>
              <Field id="ct-type" label="Enquiry type" required>
                <Select
                  id="ct-type"
                  name="requestType"
                  aria-label="Enquiry type"
                  value={requestType}
                  onChange={(e) => setRequestType(e.target.value)}
                  options={[
                    { value: 'stock', label: 'Product & stock check' },
                    { value: 'quote', label: 'Project quotation' },
                    { value: 'trade', label: 'Trade account question' },
                    { value: 'order', label: 'Existing order support' },
                  ]}
                />
              </Field>
              <Field id="ct-msg" label="Message" required>
                <textarea id="ct-msg" name="message" rows={5} required placeholder="Tell us the job, part numbers or quantities you need…" className={textareaClass} />
              </Field>
              <button type="submit" disabled={submitting} className={buttonClass({ variant: 'yellow' })}>
                {submitting ? 'Sending…' : 'Send enquiry'}
              </button>
            </form>
          </SectionCard>
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <SectionCard title="Trade counter details">
            <ul className="space-y-4 text-body">
              <li className="flex items-start gap-3">
                <CallIcon className="mt-0.5 size-5 shrink-0 text-primary-ink" />
                <div>
                  <p className="font-strong text-fg">Phone</p>
                  <a href={PHONE.href} className="text-muted hover:text-fg hover:underline">{PHONE.display}</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MailIcon className="mt-0.5 size-5 shrink-0 text-primary-ink" />
                <div>
                  <p className="font-strong text-fg">Email</p>
                  <p className="text-muted">counter@bbew.example.co.uk</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPinIcon className="mt-0.5 size-5 shrink-0 text-primary-ink" />
                <div>
                  <p className="font-strong text-fg">Counter &amp; warehouse</p>
                  <p className="text-muted">BB Electrical Wholesalers<br />Birmingham, United Kingdom</p>
                </div>
              </li>
            </ul>
          </SectionCard>
          <SectionCard title="Quick links">
            <div className="flex flex-col gap-2">
              <Link href="/help" className={buttonClass({ variant: 'outline', size: 'sm', block: true })}>Visit Help Centre</Link>
              <Link href="/order-lookup" className={buttonClass({ variant: 'outline', size: 'sm', block: true })}>Track a guest order</Link>
              <Link href="/trade/apply" className={buttonClass({ variant: 'dark', size: 'sm', block: true })}>Apply for trade account</Link>
            </div>
          </SectionCard>
        </aside>
      </div>
    </PageContainer>
      )}
    </AnimatedSwap>
  );
}
