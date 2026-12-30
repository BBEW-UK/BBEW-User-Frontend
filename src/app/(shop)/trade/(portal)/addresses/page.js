import { AddressBookView } from '@/features/account/AddressesSupportViews';

export const metadata = { title: 'Business address book' };

export default function TradeAddressesPage() {
  return <AddressBookView scope="BUSINESS" title="Business Address Book" />;
}
