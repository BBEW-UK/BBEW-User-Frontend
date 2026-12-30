'use client';

import { useState } from 'react';

import { cn } from '@/lib/cn';

import { ProductResults, ViewToggle } from './ProductViewSwitch';

/**
 * A titled product collection with the listing's Grid / List switch. Switching view
 * looks exactly as it does on /products (same toggle, same grid and list).
 */
export function ProductCollectionView({ title, subtitle, products, defaultView = 'grid', actions, className }) {
  const [view, setView] = useState(defaultView);

  return (
    <section className={cn('space-y-6', className)}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          {title ? <h2 className="text-h2 text-fg">{title}</h2> : null}
          {subtitle ? <p className="mt-1 text-body text-muted">{subtitle}</p> : null}
        </div>
        <div className="flex items-center gap-2">
          {actions}
          <ViewToggle value={view} onChange={setView} />
        </div>
      </div>

      <ProductResults products={products} view={view} />
    </section>
  );
}
