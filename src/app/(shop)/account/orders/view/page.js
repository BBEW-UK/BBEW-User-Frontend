import { Suspense } from 'react';

import { OrderDetailView } from '@/features/account/OrdersViews';

export const metadata = { title: 'Order details' };

export default function OrderViewPage() {
  return (
    <Suspense fallback={<div className="h-64 rounded-2xl bg-panel" />}>
      <OrderDetailView />
    </Suspense>
  );
}
