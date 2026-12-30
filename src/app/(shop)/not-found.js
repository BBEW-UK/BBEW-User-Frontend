import { NotFoundView } from '@/components/shop/NotFoundView';

export const metadata = { title: 'Not found' };

/** A product or page under the shop that does not exist (inside the shop layout). */
export default function ShopNotFound() {
  return <NotFoundView />;
}
