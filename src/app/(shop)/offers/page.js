import { OffersView } from '@/features/content/BrandViews';
import { getShopCatalogue } from '@/lib/server/catalogue';

export const metadata = { title: 'Offers & clearance' };

export default async function OffersPage() {
  const catalogue = await getShopCatalogue();
  const all = catalogue?.products ?? [];
  const offers = all.filter((p) => p.offer === 'offers');
  const clearance = all.filter((p) => p.offer === 'clearance');
  return <OffersView offers={offers} clearance={clearance} />;
}
