import { PolicyView } from '@/features/content/PolicyView';
import { contentService } from '@/lib/services/content';

export const metadata = { title: 'UK delivery information' };

export default async function DeliveryPage() {
  const doc = await contentService.getPolicy('delivery');
  return <PolicyView doc={doc} />;
}
