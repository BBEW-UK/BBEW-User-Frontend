'use client';

import Link from 'next/link';
import { useId } from 'react';

import { CallIcon } from '@/components/icons';
import { Dialog, DialogHeader } from '@/components/ui/Dialog';
import { cn } from '@/lib/cn';
import { PHONE } from '@/lib/site';
import { useShop } from '@/lib/shop/ShopProvider';

import { CountBadge } from '../CountBadge';
import { ACCOUNT_TOOLS, SITE_LINKS } from '../shopNav';

const TILE =
  'pressable relative flex min-h-24 w-full flex-col items-start justify-between gap-3 rounded-2xl border border-border bg-surface p-3.5 text-left text-body font-strong hover:bg-surface-hover';

/**
 * Menu (build spec 7.6), opened from More in the bottom bar. Mobile first: a two-column
 * grid of icon tiles (spec 10A), the account tools first, then the site's places and a
 * call button. The VAT and theme switches stay in the header.
 */
export function MenuDialog() {
  const { dialog, closeDialog, openDialog, compare } = useShop();
  const id = useId();
  const places = SITE_LINKS.filter((l) => l.key !== 'home');

  return (
    <Dialog open={dialog?.name === 'menu'} onClose={closeDialog} labelledBy={`${id}-title`} variant="drawer">
      <DialogHeader id={`${id}-title`} title="Menu" onClose={closeDialog} tone="primary" />
      <div className="flex-1 space-y-6 overflow-y-auto px-4 py-5 sm:px-6">
        <section aria-labelledby={`${id}-account`}>
          <h3 id={`${id}-account`} className="mb-2 text-h6 text-muted">
            Your account
          </h3>
          <ul className="grid grid-cols-2 gap-2">
            {ACCOUNT_TOOLS.map(({ key, label, icon: Icon, dialog: name, badge }) => {
              const extra = badge === 'compare' ? compare.length : 0;
              return (
                <li key={key}>
                  <button
                    type="button"
                    onClick={() => openDialog(name)}
                    aria-label={extra ? `${label}, ${extra} ${extra === 1 ? 'product' : 'products'}` : undefined}
                    className={TILE}
                  >
                    <TileIcon icon={Icon} />
                    {label}
                    <CountBadge count={extra} tone="ink" className="absolute top-3 right-3" />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby={`${id}-shop`}>
          <h3 id={`${id}-shop`} className="mb-2 text-h6 text-muted">
            Shop with us
          </h3>
          <ul className="grid grid-cols-2 gap-2">
            {places.map(({ key, label, icon: Icon, href }) => (
              <li key={key}>
                <Link href={href} onClick={closeDialog} className={TILE}>
                  <TileIcon icon={Icon} />
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a href={PHONE.href} className={cn(TILE, 'border-primary bg-primary-soft hover:bg-primary-soft')}>
                <TileIcon icon={CallIcon} tone="primary" />
                <span>
                  Call us
                  <span className="block text-caption font-text text-muted">{PHONE.display}</span>
                </span>
              </a>
            </li>
          </ul>
        </section>
      </div>
    </Dialog>
  );
}

function TileIcon({ icon: Icon, tone = 'plain' }) {
  return (
    <span
      className={cn(
        'grid size-10 place-items-center rounded-full',
        tone === 'primary' ? 'bg-primary text-on-primary' : 'bg-panel text-fg',
      )}
    >
      <Icon className="size-5.5" />
    </span>
  );
}
