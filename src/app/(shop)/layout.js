import { ShopChrome } from '@/components/layout/ShopChrome';
import { IS_MOCK } from '@/lib/config';
import { getShopCatalogue } from '@/lib/server/catalogue';

// The demo catalogue (mock mode) stays out of search results (docs/open-questions.md #3).
export const metadata = IS_MOCK ? { robots: { index: false, follow: false } } : {};

/** Shop pages: header, footer, dialogs and the shared basket state. */
export default async function ShopLayout({ children }) {
  const catalogue = await getShopCatalogue();
  return <ShopChrome catalogue={catalogue}>{children}</ShopChrome>;
}
