import { SavedBasketsListView } from '@/features/account/SavedBasketsViews';

export const metadata = { title: 'Trade saved purchasing lists' };

export default function TradeListsPage() {
  return <SavedBasketsListView basePath="/trade/lists" title="Trade Saved Purchasing Lists" />;
}
