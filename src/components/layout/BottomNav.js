'use client';

import { LayoutGroup, motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { ContentPasteIcon, GridViewIcon, HomeIcon, MoreHorizIcon } from '@/components/icons';
import { cn } from '@/lib/cn';
import { spring } from '@/lib/motion';
import { useShop } from '@/lib/shop/ShopProvider';

/** Dialogs reached from More: More stays marked while one of them is open. */
const MORE_DIALOGS = ['menu', 'trade', 'compare', 'signin'];

/**
 * The bottom bar below `lg`, the admin's mobile-first pattern: the places a customer
 * uses most (Home, Products, Quick order) within thumb reach, and More for everything
 * else (the Menu). Basket is in the header, beside the theme switch. A yellow marker
 * slides to the current one.
 */
export function BottomNav() {
  const pathname = usePathname();
  const { dialog, openDialog } = useShop();
  const open = dialog?.name;

  const items = [
    { key: 'home', label: 'Home', icon: HomeIcon, href: '/', active: !open && pathname === '/' },
    { key: 'products', label: 'Products', icon: GridViewIcon, href: '/products', active: !open && pathname.startsWith('/products') },
    { key: 'quick', label: 'Quick order', icon: ContentPasteIcon, dialog: 'quick', active: open === 'quick' },
    { key: 'more', label: 'More', icon: MoreHorizIcon, dialog: 'menu', active: MORE_DIALOGS.includes(open) },
  ];

  return (
    <nav aria-label="Shop" className="glass fixed inset-x-0 bottom-0 z-30 border-t border-border pb-safe shadow-glass lg:hidden print:hidden">
      <LayoutGroup id="bottom-nav">
        <ul className="mx-auto grid h-bottom-nav max-w-md grid-cols-4">
          {items.map((item) => (
            <li key={item.key}>
              <BottomItem item={item} onOpen={() => openDialog(item.dialog)} />
            </li>
          ))}
        </ul>
      </LayoutGroup>
    </nav>
  );
}

function BottomItem({ item, onOpen }) {
  const { label, icon: Icon, href, active } = item;
  const inner = (
    <>
      <span className="relative grid h-8 w-14 place-items-center">
        {active ? (
          <motion.span layoutId="bottom-active" transition={spring.snappy} aria-hidden="true" className="absolute inset-0 rounded-full bg-primary" />
        ) : null}
        <motion.span animate={{ scale: active ? 1.08 : 1, y: active ? -1 : 0 }} transition={spring.snappy} className="relative inline-grid">
          <Icon className={cn('size-6', active ? 'text-on-primary' : 'text-muted')} />
        </motion.span>
      </span>
      <span className={cn('text-meta font-strong', active ? 'text-fg' : 'text-muted')}>{label}</span>
    </>
  );
  const className = 'pressable flex h-full w-full flex-col items-center justify-center gap-0.5';

  if (href) {
    return (
      <Link href={href} aria-current={active ? 'page' : undefined} className={className}>
        {inner}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onOpen} aria-haspopup="dialog" className={className}>
      {inner}
    </button>
  );
}
