import { Suspense } from 'react';

import { OrderTrackingView } from '@/features/account/OrdersViews';

export const metadata = { title: 'Order tracking' };

export default function OrderTrackingPage() {
  return (
    <Suspense fallback={<div className="h-64 rounded-2xl bg-panel" />}>
      <OrderTrackingView />
    </Suspense>
  );
}
