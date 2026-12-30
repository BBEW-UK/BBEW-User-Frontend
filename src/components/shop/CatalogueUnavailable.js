import { PHONE } from '@/lib/site';

/**
 * Shown in live mode while the catalogue service has no live implementation
 * (src/lib/services/catalogue.js), instead of failing the page.
 */
export function CatalogueUnavailable() {
  return (
    <div className="mx-auto max-w-page px-page py-section">
      <div className="rounded-3xl bg-panel p-8 text-center sm:p-12">
        <h1 className="text-h2">Our online range is on its way</h1>
        <p className="mx-auto mt-3 max-w-prose text-body text-muted">
          Products aren’t available online yet. Call the team on{' '}
          <a href={PHONE.href} className="whitespace-nowrap text-fg underline underline-offset-4">
            {PHONE.display}
          </a>{' '}
          or visit the trade counter.
        </p>
      </div>
    </div>
  );
}
