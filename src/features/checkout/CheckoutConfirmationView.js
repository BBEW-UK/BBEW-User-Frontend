import Link from 'next/link';

import { CheckCircleIcon, PackageIcon, ReceiptIcon } from '@/components/icons';
import { PageContainer, PreviewBanner, SectionCard } from '@/components/shop/PageShell';
import { StatusBadge } from '@/components/shop/StatusBadge';
import { buttonClass } from '@/components/ui/button';

/**
 * Checkout confirmation screen (bbew_checkout_payment_confirmation_* success state).
 */
export function CheckoutConfirmationView() {
  return (
    <PageContainer className="max-w-3xl">
      <SectionCard bodyClassName="py-10 text-center">
        <span className="mx-auto mb-4 inline-grid size-16 place-items-center rounded-full bg-success-soft text-success">
          <CheckCircleIcon className="size-9" />
        </span>
        <h1 className="text-h1-product text-fg">Order confirmed.</h1>
        <p className="mx-auto mt-3 max-w-lg text-body text-muted">
          Thank you for ordering with BB Electrical Wholesalers. Reference <strong className="font-mono text-fg">BBEW-2026-90412</strong> has been created.
        </p>

        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <StatusBadge status="PROCESSING" prefix="Order" />
          <StatusBadge status="PAID" prefix="Payment" />
          <StatusBadge status="UNFULFILLED" prefix="Fulfilment" />
        </div>

        <PreviewBanner className="mx-auto mt-6 max-w-lg text-left" text="This is a preview confirmation screen — no live charge or dispatch has occurred." />

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/account/orders/view?id=BBEW-2026-90412" className={buttonClass({ variant: 'yellow' })}>
            <PackageIcon />
            Track this order
          </Link>
          <Link href="/account/invoices/view?id=INV-2026-0142" className={buttonClass({ variant: 'outline' })}>
            <ReceiptIcon />
            View invoice preview
          </Link>
          <Link href="/products" className={buttonClass({ variant: 'dark' })}>
            Continue shopping
          </Link>
        </div>
      </SectionCard>
    </PageContainer>
  );
}
