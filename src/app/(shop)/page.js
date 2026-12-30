import { HomeView } from '@/features/home/HomeView';
import { getShopCatalogue } from '@/lib/server/catalogue';

export const metadata = {
  title: { absolute: 'BB Electrical Wholesalers | Just ask BB.' },
  description:
    'One fitting or a full rewire? BB Electrical Wholesalers, Birmingham: electrical, lighting, security and fire products for the trade and the public.',
};

export default async function HomePage() {
  const catalogue = await getShopCatalogue();
  return <HomeView catalogue={catalogue} />;
}
