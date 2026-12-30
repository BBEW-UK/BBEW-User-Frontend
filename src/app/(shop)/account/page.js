import { Suspense } from 'react';

import { AccountDashboardView } from '@/features/account/DashboardView';

export const metadata = { title: 'Account overview' };

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="h-64 rounded-lg bg-panel" />}>
      <AccountDashboardView />
    </Suspense>
  );
}
