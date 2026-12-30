import { HelpCentreView } from '@/features/content/HelpViews';
import { contentService } from '@/lib/services/content';

export const metadata = { title: 'Help centre' };

export default async function HelpPage() {
  const [categories, articles] = await Promise.all([
    contentService.listHelpCategories(),
    contentService.listHelpArticles(),
  ]);
  return <HelpCentreView categories={categories} articles={articles} />;
}
