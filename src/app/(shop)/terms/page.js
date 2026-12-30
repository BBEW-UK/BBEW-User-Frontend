import { PolicyView } from '@/features/content/PolicyView';
import { contentService } from '@/lib/services/content';

export const metadata = { title: 'Terms and conditions' };

export default async function TermsPage() {
  const doc = await contentService.getPolicy('terms');
  return <PolicyView doc={doc} />;
}
