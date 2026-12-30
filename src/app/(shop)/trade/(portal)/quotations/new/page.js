import { NewQuotationView } from '@/features/account/QuotationsViews';

export const metadata = { title: 'New trade quotation' };

export default function TradeNewQuotationPage() {
  return <NewQuotationView basePath="/trade/quotations" />;
}
