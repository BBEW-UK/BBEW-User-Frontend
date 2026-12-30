'use client';

import { useSearchParams } from 'next/navigation';
import { useId, useState } from 'react';

import {
  CloseIcon,
  FilterAltOffIcon,
  SearchIcon,
  SearchOffIcon,
} from '@/components/icons';
import { CategoryTabs } from '@/components/shop/CategoryTabs';
import { DemoNote } from '@/components/shop/DemoNote';
import { ProductResults, ViewToggle } from '@/components/shop/ProductViewSwitch';
import { buttonClass } from '@/components/ui/button';
import { Select } from '@/components/ui/Select';
import { cn } from '@/lib/cn';
import { matchesQuery } from '@/lib/shop/search';

const SORTS = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price, low to high' },
  { id: 'price-desc', label: 'Price, high to low' },
  { id: 'name', label: 'Name, A to Z' },
];

const OFFERS = { offers: 'Offers', clearance: 'Clearance' };

const KEYS = ['cat', 'offer', 'brand', 'q', 'sort', 'view'];

/** The listing with its filters read from the URL. */
export function ProductBrowserFromUrl({ catalogue }) {
  const params = useSearchParams();
  const query = Object.fromEntries(KEYS.map((k) => [k, params.get(k) ?? undefined]));
  return <ProductBrowser catalogue={catalogue} query={query} />;
}

/**
 * Filters, sort, view and the product grid. Changing a control rewrites the URL with
 * history.replaceState, which Next.js syncs with useSearchParams without a server round
 * trip, so filtered views can be shared and the back button leaves the page.
 *
 * @param {{ catalogue: { categories: object[], products: import('@/lib/services/catalogue').Product[], brands: string[] },
 *   query: Partial<Record<'cat' | 'offer' | 'brand' | 'q' | 'sort' | 'view', string>> }} props
 */
export function ProductBrowser({ catalogue, query }) {
  const id = useId();
  const category = catalogue.categories.some((c) => c.id === query.cat) ? query.cat : 'all';
  const offer = OFFERS[query.offer] ? query.offer : undefined;
  const brand = catalogue.brands.includes(query.brand) ? query.brand : undefined;
  const sort = SORTS.some((s) => s.id === query.sort) ? query.sort : 'featured';
  const view = query.view === 'list' ? 'list' : 'grid';
  // The filter field keeps exactly what is typed (spaces included) while the URL follows
  // it; when the URL's q changes from elsewhere (header search), the URL wins.
  const [typed, setTyped] = useState(null);
  const text = typed !== null && typed.trim() === (query.q ?? '') ? typed : (query.q ?? '');

  const update = (changes) => {
    const next = new URLSearchParams();
    const merged = { cat: category === 'all' ? undefined : category, offer, brand, q: query.q, sort, view, ...changes };
    for (const key of KEYS) {
      const value = merged[key];
      if (value && !(key === 'sort' && value === 'featured') && !(key === 'view' && value === 'grid')) next.set(key, value);
    }
    const search = next.toString();
    window.history.replaceState(null, '', search ? `?${search}` : window.location.pathname);
  };

  const products = catalogue.products
    .filter((p) => category === 'all' || p.category.id === category)
    .filter((p) => !offer || p.offer === offer)
    .filter((p) => !brand || p.brand === brand)
    .filter((p) => matchesQuery(p, text));
  // Ordering only compares prices; it never changes them.
  if (sort === 'price-asc') products.sort((a, b) => Number(a.variants[0].price.excVat) - Number(b.variants[0].price.excVat));
  if (sort === 'price-desc') products.sort((a, b) => Number(b.variants[0].price.excVat) - Number(a.variants[0].price.excVat));
  if (sort === 'name') products.sort((a, b) => a.name.localeCompare(b.name, 'en-GB'));

  const filtered = category !== 'all' || offer || brand || text.trim();

  return (
    <>
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <h1 className="text-h1-catalogue">Our products</h1>
        <div className="flex h-12 w-full items-center gap-2 rounded-xl bg-panel px-4 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus md:max-w-sm">
          <SearchIcon className="size-6 shrink-0 text-muted" />
          <label htmlFor={`${id}-filter`} className="sr-only">
            Filter by name or code
          </label>
          <input
            id={`${id}-filter`}
            type="search"
            value={text}
            onChange={(event) => {
              setTyped(event.target.value);
              update({ q: event.target.value.trim() || undefined });
            }}
            placeholder="Filter by name or code"
            className="h-full min-w-0 flex-1 bg-transparent text-body outline-none placeholder:text-muted"
          />
        </div>
      </div>

      <CategoryTabs
        className="mt-6"
        categories={catalogue.categories}
        value={category}
        onChange={(cat) => update({ cat: cat === 'all' ? undefined : cat })}
        label="Filter by category"
      />

      {/* One row on phones too (spec 10A): the selects share the width, the view switch keeps its size. */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Select
          id={`${id}-brand`}
          aria-label="Brand"
          variant="toolbar"
          className="min-w-0 flex-1 sm:w-44 sm:flex-none"
          value={brand ?? ''}
          onChange={(event) => update({ brand: event.target.value || undefined })}
          options={[{ value: '', label: 'All brands' }, ...catalogue.brands.map((b) => ({ value: b, label: b }))]}
        />
        <Select
          id={`${id}-sort`}
          aria-label="Sort by"
          variant="toolbar"
          className="min-w-0 flex-1 sm:w-52 sm:flex-none"
          value={sort}
          onChange={(event) => update({ sort: event.target.value })}
          options={SORTS.map((s) => ({ value: s.id, label: s.label }))}
        />
        {offer ? (
          <button
            type="button"
            onClick={() => update({ offer: undefined })}
            aria-label={`Remove filter: ${OFFERS[offer]}`}
            className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-selected pr-2.5 pl-3.5 text-body font-strong text-on-selected [&_svg]:size-5"
          >
            {OFFERS[offer]}
            <CloseIcon />
          </button>
        ) : null}

        <ViewToggle value={view} onChange={(value) => update({ view: value })} className="ml-auto" />
      </div>

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3">
        <p className="text-body font-strong" aria-live="polite">
          {products.length} {products.length === 1 ? 'product' : 'products'}
        </p>
        <DemoNote />
      </div>

      {products.length === 0 ? (
        <div className="mt-8 rounded-3xl bg-panel p-8 text-center sm:p-12">
          <SearchOffIcon className="mx-auto size-10 text-muted" />
          <h2 className="mt-3 text-h3 font-sans">No products match</h2>
          <p className="mt-2 text-body text-muted">Try another word or code, or clear the filters.</p>
          {filtered ? (
            <button
              type="button"
              onClick={() => {
                setTyped('');
                update({ cat: undefined, offer: undefined, brand: undefined, q: undefined });
              }}
              className={buttonClass({ variant: 'dark', className: 'mt-5' })}
            >
              <FilterAltOffIcon />
              Clear filters
            </button>
          ) : null}
        </div>
      ) : (
        <ProductResults products={products} view={view} className="mt-6" />
      )}
    </>
  );
}
