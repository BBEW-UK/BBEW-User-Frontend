import { Suspense } from 'react';

import { ContextSwitcherView } from '@/features/account/ProfileSecurityViews';

export const metadata = { title: 'Switch purchasing context' };

export default function ContextPage() {
  return (
    <Suspense fallback={<div className="h-96 rounded-lg bg-panel" />}>
      <ContextSwitcherView />
    </Suspense>
  );
}
