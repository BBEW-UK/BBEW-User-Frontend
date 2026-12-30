'use client';

import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';

import { ChevronRightIcon, CloseIcon, GridViewIcon, KeyboardArrowDownIcon, SellIcon } from '@/components/icons';
import { DemoNote } from '@/components/shop/DemoNote';
import { Price } from '@/components/shop/Price';
import { ProductArt } from '@/components/shop/ProductArt';
import { iconButtonClass } from '@/components/ui/button';
import { cn } from '@/lib/cn';
import { useFinePointer } from '@/lib/hooks/useMediaQuery';
import { transition } from '@/lib/motion';
import { useShop } from '@/lib/shop/ShopProvider';

const HOVER_OPEN_MS = 120;
const HOVER_CLOSE_MS = 220;

/**
 * The category rail (build spec 3.3): All categories, the three categories and Shop by
 * brand open the mega menu; Offers and Clearance link to the filtered listing.
 *
 * It comes first on every shop page and stays stuck under the header. On phones and
 * tablets it scrolls sideways.
 *
 * With a mouse the menu also opens on hover. Esc, a click outside, the ✕ and following
 * a link close it; so does navigating away (Activity hides the page, the layout effect
 * cleanup runs).
 */
export function CategoryRail() {
  const { catalogue } = useShop();
  const finePointer = useFinePointer();
  const [menu, setMenu] = useState(/** @type {string | null} */ (null));
  const [dockRef, docked] = useDocked();
  const rootRef = useRef(null);
  const timer = useRef(0);
  const menuId = useId();

  const categories = catalogue?.categories ?? [];

  const close = useCallback((returnFocusTo) => {
    clearTimeout(timer.current);
    setMenu(null);
    if (returnFocusTo) rootRef.current?.querySelector(`[data-menu="${returnFocusTo}"]`)?.focus();
  }, []);

  useLayoutEffect(
    () => () => {
      clearTimeout(timer.current);
      setMenu(null);
    },
    [],
  );

  useEffect(() => {
    if (!menu) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') close(menu);
    };
    const onPointer = (event) => {
      if (!rootRef.current?.contains(event.target)) close();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [menu, close]);

  const toggle = (key) => {
    clearTimeout(timer.current);
    setMenu((current) => (current === key ? null : key));
  };

  const hoverOpen = (key, event) => {
    if (!finePointer || event.pointerType !== 'mouse') return;
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMenu(key), menu ? 0 : HOVER_OPEN_MS);
  };

  const hoverLeave = (event) => {
    if (!finePointer || event.pointerType !== 'mouse') return;
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMenu(null), HOVER_CLOSE_MS);
  };

  const trigger = { open: menu, controls: menuId, onToggle: toggle, onHover: hoverOpen };

  const activeCategory = menu && menu !== 'brands' ? (menu === 'all' ? categories[0]?.id : menu) : null;

  return (
    <div
      ref={dockRef}
      data-dock={docked ? 'top' : undefined}
      className="sticky top-header z-30 py-3 transition-colors duration-200 data-[dock=top]:glass-band"
    >
      <div
        ref={rootRef}
        className="relative mx-auto max-w-page px-page"
        onPointerLeave={hoverLeave}
        onPointerEnter={() => clearTimeout(timer.current)}
      >
        <nav
          aria-label="Shop by category"
          className="relative overflow-x-auto rounded-2xl border border-transparent bg-panel p-1 scrollbar-none"
        >
          <ul className="flex w-max min-w-full items-center gap-1 lg:justify-between">
            <li>
              <RailMenuButton {...trigger} menuKey="all" className="bg-ink text-on-ink hover:bg-ink-hover">
                <GridViewIcon />
                All categories
              </RailMenuButton>
            </li>
            {categories.map((category) => (
              <li key={category.id}>
                <RailMenuButton {...trigger} menuKey={category.id}>
                  {category.name}
                </RailMenuButton>
              </li>
            ))}
            <li>
              <RailMenuButton {...trigger} menuKey="brands">
                Shop by brand
              </RailMenuButton>
            </li>
            <li>
              <Link href="/products?offer=offers" className={cn(RAIL_ITEM, 'text-fg hover:bg-surface-hover')}>
                <SellIcon />
                Offers
              </Link>
            </li>
            <li>
              <Link href="/products?offer=clearance" className={cn(RAIL_ITEM, 'text-fg hover:bg-surface-hover')}>
                Clearance
              </Link>
            </li>
          </ul>
        </nav>

        <AnimatePresence>
          {menu && catalogue ? (
            <motion.div
              key="mega"
              id={menuId}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={transition.hoverMenu}
              className="absolute inset-x-0 top-full px-page pt-2"
            >
              {/* Solid, not glass: when docked at the top the rail band behind it already
                  blurs, and a nested backdrop-filter only sees inside its parent. */}
              <div className="mega-scroll relative rounded-3xl border border-border bg-surface p-4 shadow-pop sm:p-6 lg:p-8">
                <button
                  type="button"
                  onClick={() => close(menu)}
                  aria-label="Close menu"
                  className={iconButtonClass({ round: true, className: 'absolute top-3 right-3' })}
                >
                  <CloseIcon />
                </button>
                {menu === 'brands' ? (
                  <BrandMenu catalogue={catalogue} onNavigate={() => close()} />
                ) : (
                  <MegaMenu
                    catalogue={catalogue}
                    active={activeCategory}
                    onPick={(id) => setMenu(id)}
                    onNavigate={() => close()}
                  />
                )}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

/**
 * Whether the rail is resting under the header: true from the start, false once the end
 * of the page pushes it away. Measured after layout and on scroll and resize, never
 * during render.
 */
function useDocked() {
  const ref = useRef(/** @type {HTMLDivElement | null} */ (null));
  const [docked, setDocked] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let frame = 0;
    const measure = () => {
      frame = 0;
      // The header's border puts the rail 1px lower before the page is scrolled.
      setDocked(Math.abs(el.getBoundingClientRect().top - parseFloat(getComputedStyle(el).top)) < 2);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return /** @type {const} */ ([ref, docked]);
}

const RAIL_ITEM =
  'pressable inline-flex h-11 items-center gap-1.5 rounded-xl px-3.5 text-body font-strong whitespace-nowrap transition-colors duration-150 lg:px-5 lg:text-body [&_svg]:size-5';

/**
 * A rail item that opens the mega menu. "All categories" passes its own look; the others
 * turn yellow while their menu is open and their chevron turns over.
 */
function RailMenuButton({ menuKey, open, controls, onToggle, onHover, className, children }) {
  const expanded = open === menuKey;
  return (
    <button
      type="button"
      data-menu={menuKey}
      aria-expanded={expanded}
      aria-controls={controls}
      onClick={() => onToggle(menuKey)}
      onPointerEnter={(event) => onHover(menuKey, event)}
      className={cn(
        RAIL_ITEM,
        className ?? (expanded ? 'bg-primary text-on-primary' : 'text-fg hover:bg-surface-hover'),
      )}
    >
      {children}
      {className ? null : (
        <KeyboardArrowDownIcon
          className={cn('size-4! transition-transform duration-200', expanded && 'rotate-180')}
        />
      )}
    </button>
  );
}

const heading = 'text-h4 font-heading text-fg';
const column = 'md:border-l md:border-border md:pl-8';

/** A yellow-when-active row with a chevron, used for categories and brands. */
function PickRow({ active, onPick, children }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onPick}
      className={cn(
        'pressable flex h-11 w-full items-center justify-between gap-3 rounded-xl px-3.5 text-body whitespace-nowrap transition-colors duration-150 [&_svg]:size-4',
        active ? 'bg-primary font-strong text-on-primary' : 'hover:bg-surface-hover',
      )}
    >
      {children}
      <ChevronRightIcon className="hidden md:block" />
    </button>
  );
}

/** A plain link row in the middle column. */
function MenuLink({ href, onNavigate, children }) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="flex min-h-11 items-center rounded-lg px-1 text-body hover:underline hover:underline-offset-4"
    >
      {children}
    </Link>
  );
}

/** The "Shop …" link under the middle column. */
function ShopAllLink({ href, onNavigate, children }) {
  return (
    <div className="mt-3 border-t border-border pt-3">
      <Link
        href={href}
        onClick={onNavigate}
        className="inline-flex min-h-11 items-center gap-1.5 px-1 text-body font-strong underline-offset-4 hover:underline [&_svg]:size-4"
      >
        {children}
        <ChevronRightIcon />
      </Link>
    </div>
  );
}

/** Popular products: thumbnail, name, option and code, price. */
function PopularList({ products, onNavigate }) {
  return (
    <div className={cn('hidden md:block', column)}>
      <p className={heading}>Popular products</p>
      <ul className="mt-3 space-y-1">
        {products.map((p) => {
          const v = p.variants[0];
          return (
            <li key={p.id}>
              <Link
                href={`/products/${p.id}`}
                onClick={onNavigate}
                className="pressable flex items-center gap-3 rounded-2xl p-2 pr-4 hover:bg-surface-hover"
              >
                <ProductArt product={p} decorative className="size-12 shrink-0 rounded-xl" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-body font-strong">{p.name}</span>
                  <span className="block truncate text-caption font-text text-muted">
                    {v.label} · {v.sku}
                  </span>
                </span>
                <Price price={v.price} className="text-body font-strong" />
              </Link>
            </li>
          );
        })}
      </ul>
      <DemoNote className="mt-3 px-2 text-caption" />
    </div>
  );
}

/** Three columns: categories, the active category's products, popular products. */
function MegaMenu({ catalogue, active, onPick, onNavigate }) {
  const category = catalogue.categories.find((c) => c.id === active) ?? catalogue.categories[0];
  const products = catalogue.products.filter((p) => p.category.id === category.id);
  const popular = (catalogue.popular[category.id] ?? []).map((id) => catalogue.byId[id]).filter(Boolean);

  return (
    <div className="grid gap-6 md:grid-cols-mega md:gap-8">
      <div>
        <p className={heading}>Categories</p>
        <ul className="mt-3 flex gap-1 overflow-x-auto scrollbar-none md:flex-col md:overflow-visible">
          {catalogue.categories.map((c) => (
            <li key={c.id}>
              <PickRow active={c.id === category.id} onPick={() => onPick(c.id)}>
                {c.name}
              </PickRow>
            </li>
          ))}
          <li className="md:mt-2 md:border-t md:border-border md:pt-2">
            <Link
              href="/products"
              onClick={onNavigate}
              className="flex h-11 items-center rounded-xl px-3.5 text-body font-strong whitespace-nowrap underline-offset-4 hover:underline"
            >
              All products
            </Link>
          </li>
        </ul>
      </div>

      <div className={column}>
        <p className={heading}>{category.name}</p>
        <ul className="mt-3">
          {products.map((p) => (
            <li key={p.id}>
              <MenuLink href={`/products/${p.id}`} onNavigate={onNavigate}>
                {p.name}
              </MenuLink>
            </li>
          ))}
        </ul>
        <ShopAllLink href={`/products?cat=${category.id}`} onNavigate={onNavigate}>
          Shop {category.name}
        </ShopAllLink>
      </div>

      <PopularList products={popular} onNavigate={onNavigate} />
    </div>
  );
}

/** Three columns, as in the reference: brands, the active brand's products, its most popular. */
function BrandMenu({ catalogue, onNavigate }) {
  const { brands, products } = catalogue;
  const [active, setActive] = useState(brands[0]);
  const brand = brands.includes(active) ? active : brands[0];
  const ofBrand = products.filter((p) => p.brand === brand);

  return (
    <div className="grid gap-6 md:grid-cols-mega md:gap-8">
      <div>
        <p className={heading}>Shop by brand</p>
        <ul className="mt-3 flex gap-1 overflow-x-auto scrollbar-none md:flex-col md:overflow-visible">
          {brands.map((b) => (
            <li key={b}>
              <PickRow active={b === brand} onPick={() => setActive(b)}>
                {b}
              </PickRow>
            </li>
          ))}
          <li className="md:mt-2 md:border-t md:border-border md:pt-2">
            <Link
              href="/products"
              onClick={onNavigate}
              className="flex h-11 items-center rounded-xl px-3.5 text-body font-strong whitespace-nowrap underline-offset-4 hover:underline"
            >
              All products
            </Link>
          </li>
        </ul>
      </div>

      <div className={column}>
        <p className={heading}>{brand}</p>
        <ul className="mt-3">
          {ofBrand.map((p) => (
            <li key={p.id}>
              <MenuLink href={`/products/${p.id}`} onNavigate={onNavigate}>
                {p.name}
              </MenuLink>
            </li>
          ))}
        </ul>
        <ShopAllLink href={`/products?brand=${encodeURIComponent(brand)}`} onNavigate={onNavigate}>
          Shop {brand}
        </ShopAllLink>
      </div>

      <PopularList products={ofBrand.slice(0, 3)} onNavigate={onNavigate} />
    </div>
  );
}
