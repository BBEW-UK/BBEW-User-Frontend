'use client';

import Link from 'next/link';
import { useState } from 'react';

import { ArrowBackIcon, ArrowForwardIcon, CheckCircleIcon, UploadIcon } from '@/components/icons';
import { AuthShell } from '@/components/layout/AuthShell';
import { Field, PreviewBanner, inputClass, textareaClass } from '@/components/shop/PageShell';
import { StatusBadge } from '@/components/shop/StatusBadge';
import { buttonClass } from '@/components/ui/button';
import { AnimatedSwap, ProgressBar } from '@/components/ui/MotionPrimitives';
import { Select } from '@/components/ui/Select';
import { SlidePanels } from '@/components/ui/SlidePanels';
import { cn } from '@/lib/cn';

const STEPS = [
  'Contact details',
  'Business overview',
  'Registration & VAT',
  'Business address',
  'Proof of trade',
  'Review & submit',
];

/**
 * 6-step Trade Onboarding (bbew_trade_sign_in_6_step_onboarding_desktop_1440px /
 * bbew_trade_onboarding_mobile_390px).
 */
export function TradeApplyView() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: 'Oliver Bennett',
    role: 'Director',
    email: 'oliver@bennettelectrical.example.co.uk',
    phone: '020 7946 0821',
    businessName: 'Bennett Electrical Services Ltd',
    businessType: 'Limited Company',
    monthlySpend: '£2,000 – £5,000',
    regNumber: '12489031',
    vatNumber: 'GB 342 8912 04',
    address1: 'Unit 7, Camden Wharf',
    city: 'London',
    postcode: 'NW1 8AB',
    notes: 'Electrical contractor working across commercial fit-outs in London and the Midlands.',
  });

  const update = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <AuthShell
      tone="primary"
      kicker="BBEW Trade Onboarding"
      headline="Built for professionals."
      description="Apply for Trade Tier pricing, dedicated site delivery addresses, PO references and 30-day credit account options."
      bullets={[
        'Dedicated trade discounts and quantity pricing tiers',
        'Project quotes with downloadable PDF previews',
        'Saved purchasing lists for repeat first- and second-fix jobs',
        'Multi-site business address book and PO invoice tracking',
      ]}
    >
      <AnimatedSwap swapKey={submitted ? 'submitted' : 'wizard'}>
      {submitted ? (
        <div className="space-y-5 py-6 text-center">
          <span className="mx-auto inline-grid size-16 place-items-center rounded-full bg-success-soft text-success">
            <CheckCircleIcon className="size-9" />
          </span>
          <div className="flex justify-center">
            <StatusBadge status="SUBMITTED" prefix="Trade application" />
          </div>
          <h2 className="text-h2 text-fg">Application received.</h2>
          <p className="mx-auto max-w-md text-body text-muted">
            Our team will review <strong className="text-fg">{form.businessName}</strong> and email you within 1–2 working days. Reference <strong className="font-mono text-fg">TRD-2026-0419</strong>.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/trade/application" className={buttonClass({ variant: 'yellow' })}>
              Track application status
            </Link>
            <Link href="/trade" className={buttonClass({ variant: 'outline' })}>
              Preview approved trade portal
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-caption font-strong uppercase tracking-wide text-muted">
                Step {step + 1} of {STEPS.length}
              </p>
              <h2 className="text-h2 text-fg">{STEPS[step]}</h2>
            </div>
            <Link href="/trade/application" className="text-caption font-strong text-muted underline underline-offset-4 hover:text-fg">
              Check existing status
            </Link>
          </div>

          <ProgressBar
            percent={Math.round(((step + 1) / STEPS.length) * 100)}
            tone="primary"
            ariaLabel={`Application step ${step + 1} of ${STEPS.length}`}
          />

          <ol className="grid grid-cols-6 gap-1.5" aria-label="Application steps">
            {STEPS.map((label, i) => (
              <li key={label}>
                <button
                  type="button"
                  onClick={() => setStep(i)}
                  aria-label={`Step ${i + 1}: ${label}`}
                  className={cn(
                    'pressable flex h-8 w-full items-center justify-center rounded-md text-meta font-strong transition-colors',
                    i === step
                      ? 'bg-selected text-on-selected'
                      : i < step
                        ? 'bg-primary-soft text-primary-ink'
                        : 'bg-panel text-muted hover:text-fg',
                  )}
                >
                  {i + 1}
                </button>
              </li>
            ))}
          </ol>

          <PreviewBanner text="Preview onboarding wizard — documents are not uploaded in mock mode." />

          <SlidePanels index={step} panelKey={`trade-step-${step}`}>

          {step === 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="ta-name" label="Full name" required>
                <input id="ta-name" value={form.fullName} onChange={update('fullName')} className={inputClass} />
              </Field>
              <Field id="ta-role" label="Role / Job title" required>
                <input id="ta-role" value={form.role} onChange={update('role')} className={inputClass} />
              </Field>
              <Field id="ta-email" label="Business email" required>
                <input id="ta-email" type="email" value={form.email} onChange={update('email')} className={inputClass} />
              </Field>
              <Field id="ta-phone" label="Phone number" required>
                <input id="ta-phone" type="tel" value={form.phone} onChange={update('phone')} className={inputClass} />
              </Field>
            </div>
          ) : null}

          {step === 1 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="ta-company" label="Legal business name" required className="sm:col-span-2">
                <input id="ta-company" value={form.businessName} onChange={update('businessName')} className={inputClass} />
              </Field>
              <Field id="ta-type" label="Business type" required>
                <Select
                  id="ta-type"
                  aria-label="Business type"
                  value={form.businessType}
                  onChange={update('businessType')}
                  options={[
                    { value: 'Limited Company', label: 'Limited Company' },
                    { value: 'Sole Trader', label: 'Sole Trader' },
                    { value: 'Partnership', label: 'Partnership' },
                    { value: 'Public Sector / Facilities', label: 'Public Sector / Facilities' },
                  ]}
                />
              </Field>
              <Field id="ta-spend" label="Estimated monthly spend">
                <Select
                  id="ta-spend"
                  aria-label="Estimated monthly spend"
                  value={form.monthlySpend}
                  onChange={update('monthlySpend')}
                  options={[
                    { value: 'Under £1,000', label: 'Under £1,000' },
                    { value: '£1,000 – £2,000', label: '£1,000 – £2,000' },
                    { value: '£2,000 – £5,000', label: '£2,000 – £5,000' },
                    { value: '£5,000+', label: '£5,000+' },
                  ]}
                />
              </Field>
              <Field id="ta-notes" label="Typical projects" className="sm:col-span-2">
                <textarea id="ta-notes" rows={3} value={form.notes} onChange={update('notes')} className={textareaClass} />
              </Field>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="ta-reg" label="Companies House number">
                <input id="ta-reg" value={form.regNumber} onChange={update('regNumber')} className={inputClass} />
              </Field>
              <Field id="ta-vat" label="UK VAT number (optional)">
                <input id="ta-vat" value={form.vatNumber} onChange={update('vatNumber')} className={inputClass} />
              </Field>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="ta-addr" label="Registered street address" required className="sm:col-span-2">
                <input id="ta-addr" value={form.address1} onChange={update('address1')} className={inputClass} />
              </Field>
              <Field id="ta-city" label="Town / City" required>
                <input id="ta-city" value={form.city} onChange={update('city')} className={inputClass} />
              </Field>
              <Field id="ta-pc" label="UK postcode" required>
                <input id="ta-pc" value={form.postcode} onChange={update('postcode')} className={inputClass} />
              </Field>
            </div>
          ) : null}

          {step === 4 ? (
            <div className="space-y-4">
              <div className="flex flex-col items-center rounded-2xl border border-dashed border-border-strong bg-panel p-8 text-center">
                <span className="mb-3 inline-grid size-12 place-items-center rounded-xl bg-surface text-fg shadow-card">
                  <UploadIcon className="size-6" />
                </span>
                <p className="text-h5 text-fg">Upload proof of trade (PDF, JPG or PNG)</p>
                <p className="mt-1 max-w-md text-caption text-muted">
                  Examples: NICEIC / NAPIT certificate, company letterhead, supplier invoice or insurance schedule.
                </p>
                <button type="button" className={buttonClass({ variant: 'outline', size: 'sm', className: 'mt-4' })}>
                  Choose file (preview)
                </button>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 text-body">
                <span className="text-fg">niceic-certificate-2026.pdf</span>
                <StatusBadge status="APPROVED" />
              </div>
            </div>
          ) : null}

          {step === 5 ? (
            <dl className="divide-y divide-border rounded-2xl border border-border bg-panel/60 text-body">
              {[
                ['Contact', `${form.fullName} (${form.role})`],
                ['Email & Phone', `${form.email} · ${form.phone}`],
                ['Business', `${form.businessName} · ${form.businessType}`],
                ['Registration / VAT', `${form.regNumber} · ${form.vatNumber || 'Not supplied'}`],
                ['Address', `${form.address1}, ${form.city}, ${form.postcode}`],
                ['Estimated spend', form.monthlySpend],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-col gap-0.5 px-5 py-3 sm:flex-row sm:justify-between">
                  <dt className="font-strong text-muted">{k}</dt>
                  <dd className="text-fg">{v}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          </SlidePanels>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className={buttonClass({ variant: 'outline' })}
            >
              <ArrowBackIcon />
              Previous
            </button>
            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
                className={buttonClass({ variant: 'yellow' })}
              >
                Continue
                <ArrowForwardIcon />
              </button>
            ) : (
              <button type="button" onClick={() => setSubmitted(true)} className={buttonClass({ variant: 'yellow' })}>
                Submit trade application
                <CheckCircleIcon />
              </button>
            )}
          </div>
        </div>
      )}
      </AnimatedSwap>
    </AuthShell>
  );
}
