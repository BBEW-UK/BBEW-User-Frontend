import { Suspense } from 'react';

import { QuotationDetailView } from '@/features/account/QuotationsViews';

export const metadata = { title: 'Trade quotation details' };

export default function TradeQuotationViewPage() {
  return (
    <Suspense fallback={<div className="h-64 rounded-2xl bg-panel" />}>
      <QuotationDetailView basePath="/trade/quotations" />
    </Suspense>
  );
}
