import { ShopChrome } from '@/components/layout/ShopChrome';
import { NotFoundView } from '@/components/shop/NotFoundView';
import { getShopCatalogue } from '@/lib/server/catalogue';

export const metadata = { title: 'Not found', robots: { index: false } };

/** Any address no route matches (old links such as /contact), with the shop around it. */
export default async function NotFound() {
  const catalogue = await getShopCatalogue();
  return (
    <ShopChrome catalogue={catalogue}>
      <NotFoundView />
    </ShopChrome>
  );
}
