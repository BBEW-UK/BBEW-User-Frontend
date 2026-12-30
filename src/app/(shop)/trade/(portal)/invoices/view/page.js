import { Suspense } from 'react';

import { DocumentPreviewView } from '@/features/account/InvoicesViews';

export const metadata = { title: 'Trade document preview' };

export default function TradeInvoiceViewPage() {
  return (
    <Suspense fallback={<div className="h-64 rounded-2xl bg-panel" />}>
      <DocumentPreviewView backHref="/trade/invoices" />
    </Suspense>
  );
}
