'use client';

import { ShoppingCartIcon } from '@/components/icons';
import { buttonClass, iconButtonClass } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useShop } from '@/lib/shop/ShopProvider';

import { CountBadge } from './CountBadge';
import { Logo } from './Logo';
import { SearchBox } from './SearchBox';
import { ACCOUNT_TOOLS } from './shopNav';
import { VatToggle } from './VatToggle';

/**
 * Sticky frosted header (build spec 3.2), mobile first like the admin:
 *
 * - Phones: logo, a smaller VAT switch, the theme switch and a Basket icon with its
 *   count, then search on a second row (spec 10A). Quick order and the rest live in the
 *   bottom bar and its More menu.
 * - From `sm`: one row, with search between the logo and the switches.
 * - From `lg`: the account tools as icon buttons (with tooltips) and the Basket button;
 *   from `hd` (1320px) each tool shows its label under the icon, as in the reference.
 */
export function SiteHeader() {
  const { count, compare, openDialog } = useShop();

  return (
    <header className="glass sticky top-0 z-40 border-b border-border shadow-glass transition-colors duration-200 rail-docked:border-transparent">
      <div className="mx-auto flex h-header max-w-page flex-wrap content-start items-center gap-x-2 px-page sm:flex-nowrap sm:content-center sm:gap-x-3 hd:gap-x-4">
        <div className="flex h-16 items-center sm:h-auto">
          <Logo priority className="h-9 sm:h-11" />
        </div>

        <SearchBox className="order-last w-full sm:order-none sm:w-auto sm:max-w-md sm:flex-1" />

        <div className="ml-auto flex items-center gap-0.5 sm:ml-0 sm:gap-1">
          <VatToggle compact />
          {/* From lg the theme switch moves between Sign in and the Basket button. */}
          <ThemeToggle className="lg:hidden" />
          {/* Below lg the basket is an icon beside the theme switch; from lg it is the Basket button. */}
          <button
            type="button"
            onClick={() => openDialog('basket')}
            aria-label={count > 0 ? `Basket, ${count} ${count === 1 ? 'item' : 'items'}` : 'Basket, empty'}
            className={iconButtonClass({ round: true, className: 'relative lg:hidden [&_svg]:size-5.5' })}
          >
            <ShoppingCartIcon />
            <CountBadge count={count} className="absolute -top-0.5 -right-0.5" />
          </button>
        </div>

        <nav aria-label="Account" className="hidden items-center lg:ml-auto lg:flex">
          {ACCOUNT_TOOLS.map(({ key, label, icon: Icon, dialog, badge }) => {
            const extra = badge === 'compare' ? compare.length : 0;
            return (
              <button
                key={key}
                type="button"
                onClick={() => openDialog(dialog)}
                aria-label={extra ? `${label}, ${extra} ${extra === 1 ? 'product' : 'products'}` : label}
                title={label}
                className="pressable relative inline-flex h-11 min-w-11 items-center justify-center rounded-md px-2.5 text-caption font-text whitespace-nowrap hover:bg-surface-hover hd:h-14 hd:flex-col hd:gap-1 hd:px-2 [&_svg]:size-5.5 hd:[&_svg]:size-5"
              >
                <Icon />
                <span className="hidden hd:inline" aria-hidden="true">
                  {label}
                </span>
                <CountBadge count={extra} tone="ink" className="absolute top-0 right-0" />
              </button>
            );
          })}
        </nav>

        {/* Wrapped: the buttons' own inline-flex would beat `hidden` below lg, where the
            theme switch and Basket icon above stand in for them. */}
        <div className="hidden lg:block">
          <ThemeToggle />
        </div>
        <div className="hidden lg:block">
          <button
            type="button"
            onClick={() => openDialog('basket')}
            aria-label={count > 0 ? `Basket, ${count} ${count === 1 ? 'item' : 'items'}` : 'Basket, empty'}
            className={buttonClass({ variant: 'dark', size: 'sm', className: 'px-3.5' })}
          >
            <ShoppingCartIcon />
            Basket
            <CountBadge count={count} />
          </button>
        </div>
      </div>
    </header>
  );
}
