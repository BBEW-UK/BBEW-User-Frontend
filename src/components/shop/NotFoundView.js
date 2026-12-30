import Link from 'next/link';

import { GridViewIcon, HomeIcon, SearchOffIcon } from '@/components/icons';
import { CategoryRail } from '@/components/layout/CategoryRail';
import { buttonClass } from '@/components/ui/button';

/** Page or product not found: the rail, a short message and the way back. */
export function NotFoundView() {
  return (
    <main id="main">
      <CategoryRail />
      <div className="mx-auto max-w-page px-page py-section">
        <div className="rounded-3xl bg-panel p-8 text-center sm:p-12">
          <SearchOffIcon className="mx-auto size-10 text-muted" />
          <h1 className="mt-3 text-h2">We can’t find that page</h1>
          <p className="mx-auto mt-3 max-w-prose text-body text-muted">
            It may have moved, or the address may be mistyped. Try our range, or search for a product or code above.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Link href="/products" className={buttonClass({ variant: 'dark' })}>
              <GridViewIcon />
              Browse products
            </Link>
            <Link href="/" className={buttonClass({ variant: 'outline' })}>
              <HomeIcon />
              Go to the home page
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
