import { Suspense } from 'react';

import { TradeOrderDetailView } from '@/features/trade/TradeOrdersPricingViews';

export const metadata = { title: 'Trade order details' };

export default function TradeOrderViewPage() {
  return (
    <Suspense fallback={<div className="h-64 rounded-2xl bg-panel" />}>
      <TradeOrderDetailView />
    </Suspense>
  );
}
