'use client';

import { LayoutGroup, motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Suspense, useId } from 'react';

import { SwapIcon } from '@/components/icons';
import { buttonClass } from '@/components/ui/button';
import { cn } from '@/lib/cn';
import { IS_MOCK } from '@/lib/config';
import { spring } from '@/lib/motion';

/*
 * Navigation from the Stitch account sidebar (screen 021) and trade sidebar (081).
 * `match` lists the other routes that light the item up.
 */
const PERSONAL_NAV = [
  { href: '/account', label: 'Overview', exact: true },
  { href: '/account/orders', label: 'My Orders', match: ['/account/reorder'] },
  { href: '/account/quotations', label: 'Quotations' },
  { href: '/account/saved-baskets', label: 'Saved Baskets' },
  { href: '/account/quick-orders', label: 'Saved Quick Orders' },
  { href: '/account/invoices', label: 'Invoices' },
  { href: '/account/returns', label: 'Returns & Refunds' },
  { href: '/account/addresses', label: 'Addresses' },
  { href: '/account/support', label: 'Support' },
  { href: '/account/notifications', label: 'Notifications' },
  { href: '/account/profile', label: 'Profile & Security', match: ['/account/security'] },
];

const TRADE_NAV = [
  { href: '/trade', label: 'Overview', exact: true },
  { href: '/trade/analytics', label: 'Analytics' },
  { href: '/trade/orders', label: 'My Orders' },
  { href: '/trade/pricing', label: 'My Trade Pricing' },
  { href: '/trade/quotations', label: 'Quotations' },
  { href: '/trade/lists', label: 'Saved Baskets' },
  { href: '/trade/invoices', label: 'Invoices & Credit Notes' },
  { href: '/trade/addresses', label: 'Business Addresses' },
  { href: '/trade/company', label: 'Company Profile' },
  { href: '/trade/application', label: 'Application Status' },
];

/*
 * Personal pages that show the sidebar in the designs (the hubs). Detail and flow
 * screens (order details, tracking, reorder, new quotation, security settings, the
 * context switch…) are full width with a back button instead.
 */
const PERSONAL_HUBS = new Set([...PERSONAL_NAV.map((item) => item.href), '/account/notifications/preferences']);

function isActive(pathname, item) {
  if (!pathname) return false;
  if (item.exact) return pathname === item.href;
  return [item.href, ...(item.match ?? [])].some((href) => pathname === href || pathname.startsWith(`${href}/`));
}

function AccountNav({ mode }) {
  const pathname = usePathname();
  const navId = useId();
  const isTrade = mode === 'trade';
  if (!isTrade && !PERSONAL_HUBS.has(pathname)) return null;

  const items = isTrade ? TRADE_NAV : PERSONAL_NAV;
  const label = isTrade ? 'Trade account' : 'Customer account';
  const contextHref = isTrade ? '/account/context?current=business' : '/account/context';
  const contextLabel = isTrade
    ? 'Trade Account · Bennett Electrical Services Ltd'
    : 'Personal Account · Oliver Bennett';

  return (
    <>
      {/* Phones and tablets: the account pill and a scrolling strip of section pills. */}
      <div className="space-y-3 lg:hidden">
        <Link
          href={contextHref}
          className="pressable inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-border bg-surface px-3.5 text-meta font-strong text-fg hover:bg-surface-hover"
        >
          <SwapIcon className="size-4 shrink-0 text-muted" />
          <span className="truncate">
            {contextLabel}
            {IS_MOCK ? ' (Demo)' : ''}
          </span>
        </Link>
        <LayoutGroup id={`${navId}-strip`}>
          <nav aria-label={label} className="relative -mx-4 overflow-x-auto px-4 scrollbar-none">
            <ul className="flex w-max gap-1.5 pb-1">
              {items.map((item) => {
                const active = isActive(pathname, item);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'pressable relative inline-flex h-11 items-center rounded-full px-4 text-caption font-strong whitespace-nowrap',
                        active ? 'text-on-selected' : 'text-muted hover:text-fg',
                      )}
                    >
                      {active ? (
                        <motion.span
                          layoutId="account-strip-pill"
                          transition={spring.snappy}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full bg-selected"
                        />
                      ) : null}
                      <span className="relative">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </LayoutGroup>
      </div>

      {/* From lg: the white bordered sidebar (Stitch `w-[260px] rounded-lg border p-4`). */}
      <aside className="hidden w-65 shrink-0 lg:sticky lg:top-header lg:-mt-6 lg:block lg:pt-6">
        <div className="space-y-3">
          <Link
            href={contextHref}
            className="pressable flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface px-3.5 text-meta font-strong text-fg hover:bg-surface-hover"
          >
            <SwapIcon className="size-4 shrink-0 text-muted" />
            <span className="min-w-0 truncate">
              {contextLabel}
              {IS_MOCK ? ' (Demo)' : ''}
            </span>
          </Link>
          <LayoutGroup id={`${navId}-side`}>
            <nav aria-label={label} className="rounded-lg border border-border bg-surface p-4">
              <ul className="space-y-1">
                {items.map((item) => {
                  const active = isActive(pathname, item);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'pressable relative flex min-h-11 items-center rounded-lg px-4 text-caption',
                          active ? 'font-strong text-fg' : 'font-medium text-muted hover:bg-panel hover:text-fg',
                        )}
                      >
                        {active ? (
                          <motion.span
                            layoutId="account-side-pill"
                            transition={spring.snappy}
                            aria-hidden="true"
                            className="absolute inset-0 rounded-lg bg-primary-soft"
                          />
                        ) : null}
                        <span className="relative truncate">{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 border-t border-border pt-3">
                {isTrade ? (
                  <Link href="/account" className={buttonClass({ variant: 'outline', size: 'sm', block: true })}>
                    Personal Account
                  </Link>
                ) : (
                  <Link href="/trade/apply" className={buttonClass({ variant: 'dark', size: 'sm', block: true })}>
                    Apply for Trade Account
                  </Link>
                )}
              </div>
            </nav>
          </LayoutGroup>
        </div>
      </aside>
    </>
  );
}

/**
 * Layout for the personal account (021–077, 100) and the trade portal (078–099). The
 * sidebar shows on the hub pages; detail and flow screens use the full width. Always
 * renders {children} so Cache Components instant-navigation validation passes.
 */
export function AccountShell({ mode = 'personal', children }) {
  return (
    <div className="mx-auto w-full max-w-page px-page py-6 sm:py-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        <Suspense fallback={null}>
          <AccountNav mode={mode} />
        </Suspense>
        <main id="main" className="min-w-0 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
