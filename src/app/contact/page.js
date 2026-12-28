import { ContactView } from '@/features/contact/ContactView';

// Out of search results until indexing before launch is decided (docs/open-questions.md #3).
export const metadata = {
  title: { absolute: 'Contact BBEW | BB Electrical Wholesalers' },
  description: 'Contact BB Electrical Wholesalers. Send a quick message, call the Stirchley trade counter or find us on the map.',
  robots: { index: false, follow: false },
};

export default function ContactPage() {
  return <ContactView />;
}
