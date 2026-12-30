import { PolicyView } from '@/features/content/PolicyView';
import { contentService } from '@/lib/services/content';

export const metadata = { title: 'Privacy policy' };

export default async function PrivacyPage() {
  const doc = await contentService.getPolicy('privacy');
  return <PolicyView doc={doc} />;
}
