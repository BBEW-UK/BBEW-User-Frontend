import { Suspense } from 'react';

import { QuotationDetailView } from '@/features/account/QuotationsViews';

export const metadata = { title: 'Quotation details' };

export default function QuotationViewPage() {
  return (
    <Suspense fallback={<div className="h-64 rounded-2xl bg-panel" />}>
      <QuotationDetailView />
    </Suspense>
  );
}
