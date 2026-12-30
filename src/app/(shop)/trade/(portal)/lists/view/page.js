import { Suspense } from 'react';

import { SavedBasketDetailView } from '@/features/account/SavedBasketsViews';

export const metadata = { title: 'Purchasing list details' };

export default function TradeListViewPage() {
  return (
    <Suspense fallback={<div className="h-64 rounded-2xl bg-panel" />}>
      <SavedBasketDetailView basePath="/trade/lists" />
    </Suspense>
  );
}
