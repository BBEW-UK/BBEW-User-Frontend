import { InvoicesCentreView } from '@/features/account/InvoicesViews';

export const metadata = { title: 'Trade invoice & credit note centre' };

export default function TradeInvoicesPage() {
  return <InvoicesCentreView title="Trade Invoice & Credit Note Centre" basePath="/trade/invoices" />;
}
