import { CustomerEnquiriesView } from '@/features/customer-enquiries/CustomerEnquiriesView';

export const metadata = {
  title: { absolute: 'Customer enquiries | BB Electrical Wholesalers' },
  robots: { index: false, follow: false },
};

export default function CustomerEnquiryPage() {
  return <CustomerEnquiriesView />;
}
