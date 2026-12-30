import { Suspense } from 'react';

import { SavedBasketDetailView } from '@/features/account/SavedBasketsViews';

export const metadata = { title: 'Saved basket details' };

export default function SavedBasketViewPage() {
  return (
    <Suspense fallback={<div className="h-64 rounded-2xl bg-panel" />}>
      <SavedBasketDetailView />
    </Suspense>
  );
}
