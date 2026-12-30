'use client';

import Link from 'next/link';
import { useState } from 'react';

import { BanIcon, CheckCircleIcon, UploadIcon, WarningIcon } from '@/components/icons';
import { Field, PageHeader, PreviewBanner, SectionCard, inputClass } from '@/components/shop/PageShell';
import { StatusBadge } from '@/components/shop/StatusBadge';
import { Badge } from '@/components/ui/Badge';
import { buttonClass } from '@/components/ui/button';
import { SlidePanels } from '@/components/ui/SlidePanels';
import { Tabs } from '@/components/ui/Tabs';
import { formatMoney } from '@/lib/format';
import { useResource } from '@/lib/hooks/useResource';
import { tradeService } from '@/lib/services/trade';
import { useShop } from '@/lib/shop/ShopProvider';

/** Screens 078 (Pending), 079 (Correction & document upload), 080 (Rejected). */
export function TradeApplicationStatusView() {
  const [state, setState] = useState('pending'); // pending | correction | rejected
  const { flash } = useShop();

  return (
    <div className="space-y-6">
      <PageHeader
        title={
          state === 'pending'
            ? 'Pending Trade Account Application'
            : state === 'correction'
              ? 'Provide Requested Information & Document'
              : 'Trade Application Not Approved'
        }
        subtitle="Preview all three trade application review states (screens 078–080)."
        actions={
          <Tabs
            ariaLabel="Application status preview"
            variant="underline"
            value={state}
            onChange={setState}
            tabs={[
              { value: 'pending', label: 'Pending (078)' },
              { value: 'correction', label: 'Correction (079)' },
              { value: 'rejected', label: 'Rejected (080)' },
            ]}
          />
        }
      />

      <SlidePanels index={['pending', 'correction', 'rejected'].indexOf(state)} panelKey={state}>
      {state === 'pending' ? (
        <SectionCard title="TRD-2026-0419 — Under review" actions={<StatusBadge status="SUBMITTED" prefix="Application" />}>
          <p className="text-body text-muted">Our trade desk is reviewing your business registration and proof of trade document. Typical turnaround is 1–2 working days.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href="/trade" className={buttonClass({ variant: 'dark', size: 'sm' })}>Preview approved dashboard</Link>
            <Link href="/contact" className={buttonClass({ variant: 'outline', size: 'sm' })}>Contact trade team</Link>
          </div>
        </SectionCard>
      ) : null}

      {state === 'correction' ? (
        <SectionCard title="Document re-upload requested" actions={<StatusBadge status="CORRECTION_REQUIRED" />}>
          <div className="mb-4 flex items-start gap-2.5 rounded-xl bg-warning-soft p-4 text-body text-fg">
            <WarningIcon className="mt-0.5 size-5 shrink-0" />
            <p>Please upload a clearer copy of your current NICEIC/NAPIT certificate or recent supplier invoice showing your registered company name and address.</p>
          </div>
          <div className="flex flex-col items-center rounded-xl border border-dashed border-border-strong bg-panel p-6 text-center">
            <UploadIcon className="size-6 text-muted" />
            <p className="mt-2 text-body font-strong text-fg">Upload replacement document</p>
            <button type="button" onClick={() => flash('Document uploaded for review (preview)')} className={buttonClass({ variant: 'yellow', size: 'sm', className: 'mt-3' })}>
              Resubmit application
            </button>
          </div>
        </SectionCard>
      ) : null}

      {state === 'rejected' ? (
        <SectionCard title="Application declined" actions={<StatusBadge status="REJECTED" />}>
          <p className="text-body text-muted">We were unable to verify active electrical trade status from the submitted documentation. You can continue purchasing with a personal account or reapply once updated proof is available.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href="/trade/apply" className={buttonClass({ variant: 'yellow', size: 'sm' })}>Start new application</Link>
            <Link href="/account" className={buttonClass({ variant: 'outline', size: 'sm' })}>Go to personal account</Link>
          </div>
        </SectionCard>
      ) : null}
      </SlidePanels>
    </div>
  );
}

/** Screens 093–095: Company profile, edit company info & verification review status. */
export function TradeCompanyView() {
  const { data: company } = useResource(() => tradeService.getCompany(), []);
  const { flash } = useShop();
  if (!company) return null;

  return (
    <div className="space-y-6">
      <PageHeader
        badge={
          <div className="flex flex-wrap gap-2">
            <StatusBadge status={company.tradeStatus} prefix="Trade" />
            <StatusBadge status={company.verificationStatus} />
          </div>
        }
        title="Company Profile"
        subtitle={`${company.companyName} · Co. No. ${company.registrationNumber}`}
      />
      <PreviewBanner />

      <div className="grid gap-4 sm:grid-cols-3">
        <SectionCard>
          <p className="text-caption font-strong text-muted">Credit limit Excl. VAT</p>
          <p className="mt-2 font-title text-h2 text-fg">{formatMoney(company.creditLimitExcVat)}</p>
        </SectionCard>
        <SectionCard>
          <p className="text-caption font-strong text-muted">Balance used Excl. VAT</p>
          <p className="mt-2 font-title text-h2 text-fg">{formatMoney(company.creditUsedExcVat)}</p>
        </SectionCard>
        <SectionCard>
          <p className="text-caption font-strong text-muted">Terms</p>
          <p className="mt-2 font-title text-h2 text-fg">{company.paymentTerms}</p>
        </SectionCard>
      </div>

      <SectionCard title="Edit company information (screen 094)" description="Changes to VAT or legal name trigger verification review (screen 095).">
        <form onSubmit={(e) => { e.preventDefault(); flash('Company update submitted for review (preview)'); }} className="grid gap-4 sm:grid-cols-2">
          <Field id="co-name" label="Legal company name"><input id="co-name" defaultValue={company.companyName} className={inputClass} /></Field>
          <Field id="co-vat" label="VAT number"><input id="co-vat" defaultValue={company.vatNumber} className={inputClass} /></Field>
          <Field id="co-email" label="Accounts email"><input id="co-email" type="email" defaultValue={company.accountsEmail} className={inputClass} /></Field>
          <Field id="co-phone" label="Phone number"><input id="co-phone" defaultValue={company.phone} className={inputClass} /></Field>
          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            <button type="submit" className={buttonClass({ variant: 'yellow' })}>Save &amp; submit for review</button>
            <span className="inline-flex items-center gap-1.5 text-caption text-muted">
              <CheckCircleIcon className="size-4 text-success" /> Tier 2 pricing remains active during review.
            </span>
          </div>
        </form>
      </SectionCard>
    </div>
  );
}

/** Screen 099: Restricted account guard state. */
export function RestrictedAccountView() {
  return (
    <SectionCard bodyClassName="py-12 text-center">
      <span className="mx-auto mb-4 inline-grid size-16 place-items-center rounded-full bg-danger-soft text-danger">
        <BanIcon className="size-8" />
      </span>
      <div className="mb-3 flex justify-center">
        <Badge tone="danger">Account Status: Restricted</Badge>
      </div>
      <h1 className="text-h1-product text-fg">Account Purchasing Temporarily Restricted</h1>
      <p className="mx-auto mt-3 max-w-lg text-body text-muted">
        Online ordering on this business account is temporarily paused pending verification or invoice settlement. You can still view past orders, download invoices and contact our team.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/trade/invoices" className={buttonClass({ variant: 'yellow' })}>Review invoices</Link>
        <Link href="/contact" className={buttonClass({ variant: 'outline' })}>Contact accounts team</Link>
      </div>
    </SectionCard>
  );
}
