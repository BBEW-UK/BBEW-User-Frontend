import { ShopProvider } from '@/lib/shop/ShopProvider';

import { BottomNav } from './BottomNav';
import { BasketDialog } from './dialogs/BasketDialog';
import { CompareDialog } from './dialogs/CompareDialog';
import { SignInDialog, TradeDialog } from './dialogs/InfoDialogs';
import { MenuDialog } from './dialogs/MenuDialog';
import { QuickOrderDialog } from './dialogs/QuickOrderDialog';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { Toast } from './Toast';

/**
 * Everything around a shop page: the skip link, header, footer, the bottom bar (below
 * lg, mobile first), dialogs and toasts, with
 * the shop state they share. Pages place the category rail themselves, first in `main`.
 *
 * @param {{ catalogue: Parameters<typeof ShopProvider>[0]['catalogue'], children: import('react').ReactNode }} props
 */
export function ShopChrome({ catalogue, children }) {
  return (
    <ShopProvider catalogue={catalogue}>
      <a
        href="#main"
        className="fixed top-2 left-2 z-50 -translate-y-20 rounded-md bg-ink px-4 py-3 text-button text-on-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <div id="top" className="flex min-h-dvh flex-col pb-bottom-nav-safe">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </div>
      <BasketDialog />
      <QuickOrderDialog />
      <CompareDialog />
      <TradeDialog />
      <SignInDialog />
      <MenuDialog />
      <BottomNav />
      <Toast />
    </ShopProvider>
  );
}
