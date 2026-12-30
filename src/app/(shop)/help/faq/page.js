import { FaqView } from '@/features/content/HelpViews';
import { contentService } from '@/lib/services/content';

export const metadata = { title: 'Frequently asked questions' };

export default async function FaqPage() {
  const faqs = await contentService.listFaqs();
  return <FaqView faqs={faqs} />;
}
