import { QuotationsListView } from '@/features/account/QuotationsViews';

export const metadata = { title: 'Trade quotations' };

export default function TradeQuotationsPage() {
  return <QuotationsListView basePath="/trade/quotations" title="Trade Quotations" />;
}
