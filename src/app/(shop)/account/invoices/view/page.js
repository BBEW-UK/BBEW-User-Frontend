import { Suspense } from 'react';

import { DocumentPreviewView } from '@/features/account/InvoicesViews';

export const metadata = { title: 'Document preview' };

export default function InvoiceViewPage() {
  return (
    <Suspense fallback={<div className="h-64 rounded-2xl bg-panel" />}>
      <DocumentPreviewView />
    </Suspense>
  );
}
