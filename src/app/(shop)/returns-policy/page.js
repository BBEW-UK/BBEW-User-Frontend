import { PolicyView } from '@/features/content/PolicyView';
import { contentService } from '@/lib/services/content';

export const metadata = { title: 'Returns policy' };

export default async function ReturnsPolicyPage() {
  const doc = await contentService.getPolicy('returns-policy');
  return <PolicyView doc={doc} />;
}
