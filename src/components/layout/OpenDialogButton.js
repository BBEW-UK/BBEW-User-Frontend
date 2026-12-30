'use client';

import { useShop } from '@/lib/shop/ShopProvider';

/**
 * A button that opens one of the shop dialogs (basket, quick order, trade account…), for
 * use inside Server Components.
 *
 * @param {{ dialog: 'basket' | 'quick' | 'compare' | 'trade' | 'signin' | 'menu', options?: object,
 *   className?: string, children: import('react').ReactNode }} props
 */
export function OpenDialogButton({ dialog, options, className, children, ...rest }) {
  const { openDialog } = useShop();
  return (
    <button type="button" className={className} onClick={() => openDialog(dialog, options)} {...rest}>
      {children}
    </button>
  );
}
