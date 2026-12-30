import { Suspense } from 'react';

import { SupportDetailView } from '@/features/account/AddressesSupportViews';

export const metadata = { title: 'Support conversation' };

export default function SupportViewPage() {
  return (
    <Suspense fallback={<div className="h-64 rounded-2xl bg-panel" />}>
      <SupportDetailView />
    </Suspense>
  );
}
