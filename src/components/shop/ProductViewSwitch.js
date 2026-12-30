'use client';

import { GridViewIcon, ViewListIcon } from '@/components/icons';
import { cn } from '@/lib/cn';

import { ProductGrid } from './ProductGrid';

const VIEWS = [
  ['grid', 'Grid view', GridViewIcon],
  ['list', 'List view', ViewListIcon],
];

/**
 * The Grid / List switch of the product listing (/products). Every product collection
 * uses it, so switching view looks the same everywhere.
 *
 * @param {{ value: 'grid' | 'list', onChange: (view: 'grid' | 'list') => void, className?: string }} props
 */
export function ViewToggle({ value, onChange, className }) {
  return (
    <div role="group" aria-label="View" className={cn('inline-flex shrink-0 rounded-xl border border-border bg-panel p-0.5', className)}>
      {VIEWS.map(([view, label, Icon]) => (
        <button
          key={view}
          type="button"
          aria-pressed={value === view}
          aria-label={label}
          onClick={() => onChange(view)}
          className={cn(
            'pressable inline-grid size-11 place-items-center rounded-lg [&_svg]:size-5',
            value === view ? 'bg-selected text-on-selected' : 'text-fg hover:bg-surface-hover',
          )}
        >
          <Icon />
        </button>
      ))}
    </div>
  );
}

/**
 * Products as the listing shows them: a 2 / 3 / 4 column grid or a list of rows. The two
 * views are separate grids (keyed), so switching swaps the layout cleanly instead of
 * stretching each card between shapes; within a view, sorting and filtering still glide.
 *
 * @param {{ products: import('@/lib/services/catalogue').Product[], view: 'grid' | 'list', className?: string }} props
 */
export function ProductResults({ products, view, className }) {
  return view === 'list' ? (
    <ProductGrid key="list" products={products} layout="list" className={cn('flex flex-col gap-3', className)} />
  ) : (
    <ProductGrid
      key="grid"
      products={products}
      className={cn('grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6', className)}
    />
  );
}
