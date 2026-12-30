'use client';

import Link from 'next/link';
import { useId } from 'react';

import { CallIcon, ContentPasteIcon, StorefrontIcon } from '@/components/icons';
import { buttonClass } from '@/components/ui/button';
import { Dialog, DialogHeader } from '@/components/ui/Dialog';
import { IS_MOCK } from '@/lib/config';
import { PHONE } from '@/lib/site';
import { useShop } from '@/lib/shop/ShopProvider';

/** Trade account (build spec 7.4). */
export function TradeDialog() {
  const { dialog, closeDialog, openDialog } = useShop();
  const id = useId();
  return (
    <Dialog open={dialog?.name === 'trade'} onClose={closeDialog} labelledBy={`${id}-title`}>
      <DialogHeader id={`${id}-title`} title="Trade account" onClose={closeDialog} tone="primary" />
      <div className="space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
        <h3 className="text-h3">Let’s talk about your next job.</h3>
        <p className="text-body text-muted">
          Working on several sites or buying for a team? Ask us about setting up an account. Bring your company
          details to the counter, or call us on{' '}
          <a href={PHONE.href} className="whitespace-nowrap text-fg underline underline-offset-4">
            {PHONE.display}
          </a>
          .
        </p>
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Link href="/trade/apply" onClick={closeDialog} className={buttonClass({ variant: 'yellow' })}>
            Apply for trade account
          </Link>
          <Link href="/trade" onClick={closeDialog} className={buttonClass({ variant: 'dark' })}>
            Open trade portal
          </Link>
          <Link href="/#counter" onClick={closeDialog} className={buttonClass({ variant: 'outline' })}>
            <StorefrontIcon />
            Visit the counter
          </Link>
          <button type="button" onClick={() => openDialog('quick')} className={buttonClass({ variant: 'quiet' })}>
            <ContentPasteIcon />
            Try quick order
          </button>
        </div>
        {IS_MOCK ? (
          <p className="text-caption font-text text-muted">Account approval and trade pricing aren’t part of this preview.</p>
        ) : null}
      </div>
    </Dialog>
  );
}

/**
 * Sign in (build spec 7.5). The spec's preview form kept a name in the browser; the
 * storefront signs in only through the API's cookie session (AGENTS.md), which is not
 * built here yet, so this says so and offers the phone and the counter instead.
 */
export function SignInDialog() {
  const { dialog, closeDialog } = useShop();
  const id = useId();
  return (
    <Dialog open={dialog?.name === 'signin'} onClose={closeDialog} labelledBy={`${id}-title`}>
      <DialogHeader id={`${id}-title`} title="Sign in" onClose={closeDialog} tone="primary" />
      <div className="space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
        <p className="text-body text-muted">
          Preview customer and trade account screens with mock data, or call the team / visit the trade counter.
        </p>
        <div className="flex flex-wrap gap-2">
          <Link href="/sign-in" onClick={closeDialog} className={buttonClass({ variant: 'yellow' })}>
            Sign in
          </Link>
          <Link href="/register" onClick={closeDialog} className={buttonClass({ variant: 'outline' })}>
            Register
          </Link>
          <Link href="/account" onClick={closeDialog} className={buttonClass({ variant: 'dark' })}>
            Account preview
          </Link>
        </div>
        <div className="flex flex-wrap gap-2 border-t border-border pt-4">
          <a href={PHONE.href} className={buttonClass({ variant: 'outline', size: 'sm' })}>
            <CallIcon />
            Call {PHONE.display}
          </a>
          <Link href="/#counter" onClick={closeDialog} className={buttonClass({ variant: 'quiet', size: 'sm' })}>
            <StorefrontIcon />
            Visit the counter
          </Link>
        </div>
      </div>
    </Dialog>
  );
}
