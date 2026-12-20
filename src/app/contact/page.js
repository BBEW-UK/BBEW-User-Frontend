import { ContactView } from '@/features/contact/ContactView';
import { contactFonts } from '@/lib/draftFonts';

// Out of search results until indexing before launch is decided (docs/open-questions.md #3).
export const metadata = {
  title: { absolute: 'Contact us | BB Electrical Wholesalers' },
  description:
    'Place an order or make an enquiry with BB Electrical Wholesalers, Birmingham. Call 0121 472 1095 or send us a message.',
  robots: { index: false, follow: false },
};

export default function ContactPage() {
  return <ContactView className={contactFonts} />;
}
