import { ProductsView } from '@/features/products/ProductsView';
import { getShopCatalogue } from '@/lib/server/catalogue';

export const metadata = {
  title: 'Our products',
  description: 'Cable, fixings, lighting, security and fire products from BB Electrical Wholesalers, Birmingham.',
};

export default async function ProductsPage() {
  const catalogue = await getShopCatalogue();
  return <ProductsView catalogue={catalogue} />;
}
