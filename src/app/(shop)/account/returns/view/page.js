import { Suspense } from 'react';

import { ReturnDetailView } from '@/features/account/ReturnsViews';

export const metadata = { title: 'Return details' };

export default function ReturnViewPage() {
  return (
    <Suspense fallback={<div className="h-64 rounded-2xl bg-panel" />}>
      <ReturnDetailView />
    </Suspense>
  );
}
