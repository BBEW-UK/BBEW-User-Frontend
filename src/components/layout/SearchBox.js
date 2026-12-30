'use client';

import { useRouter } from 'next/navigation';
import { useId, useLayoutEffect, useRef, useState } from 'react';

import { ArrowForwardIcon, SearchIcon } from '@/components/icons';
import { Price } from '@/components/shop/Price';
import { ProductArt } from '@/components/shop/ProductArt';
import { cn } from '@/lib/cn';
import { matchesQuery, variantForQuery } from '@/lib/shop/search';
import { useShop } from '@/lib/shop/ShopProvider';

const MAX_SUGGESTIONS = 5;

/**
 * Header search (build spec 3.2): a panel-coloured field with a yellow search button,
 * and up to five suggestions as you type (name, code or search terms). Enter goes to the
 * listing filtered by the query; arrow keys pick a suggestion. Combobox pattern: focus
 * stays in the field and aria-activedescendant marks the option.
 *
 * @param {{ className?: string }} props
 */
export function SearchBox({ className }) {
  const router = useRouter();
  const { catalogue } = useShop();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const rootRef = useRef(null);
  const id = useId();
  const listId = `${id}-list`;

  const trimmed = query.trim();
  const results =
    trimmed && catalogue ? catalogue.products.filter((p) => matchesQuery(p, trimmed)).slice(0, MAX_SUGGESTIONS) : [];
  const showList = open && trimmed.length > 0;

  // Close the suggestions when the page is hidden by navigation (Activity).
  useLayoutEffect(() => () => setOpen(false), []);

  const goTo = (href) => {
    setOpen(false);
    setActive(-1);
    router.push(href);
  };

  const submit = (event) => {
    event.preventDefault();
    if (active >= 0 && results[active]) {
      goTo(`/products/${results[active].id}`);
      return;
    }
    goTo(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : '/products');
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setOpen(true);
      setActive((i) => (results.length ? (i + 1) % results.length : -1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((i) => (results.length ? (i <= 0 ? results.length - 1 : i - 1) : -1));
    } else if (event.key === 'Escape') {
      if (showList) {
        event.preventDefault();
        setOpen(false);
        setActive(-1);
      }
    }
  };

  return (
    <form
      ref={rootRef}
      role="search"
      onSubmit={submit}
      onBlur={(event) => {
        if (!rootRef.current?.contains(event.relatedTarget)) setOpen(false);
      }}
      className={cn('relative', className)}
    >
      <div className="flex h-12 items-center rounded-xl bg-panel p-0.5 pl-4 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus">
        <label htmlFor={`${id}-input`} className="sr-only">
          Search products or codes
        </label>
        <input
          id={`${id}-input`}
          type="search"
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={showList && active >= 0 ? `${id}-option-${active}` : undefined}
          autoComplete="off"
          enterKeyHint="search"
          placeholder="Search products or codes"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          className="h-full min-w-0 flex-1 bg-transparent text-body text-fg outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
        />
        <button
          type="submit"
          aria-label="Search"
          className="pressable inline-grid size-11 shrink-0 place-items-center rounded-lg bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-press [&_svg]:size-6"
        >
          <SearchIcon />
        </button>
      </div>

      <div
        className={cn(
          'absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-border bg-surface shadow-pop',
          !showList && 'hidden',
        )}
      >
        <ul id={listId} role="listbox" aria-label="Suggestions" className="p-1.5">
          {results.map((product, index) => {
            const variant = variantForQuery(product, trimmed);
            return (
              <li
                key={product.id}
                id={`${id}-option-${index}`}
                role="option"
                aria-selected={index === active}
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => goTo(`/products/${product.id}`)}
                onPointerMove={() => setActive(index)}
                className={cn(
                  'flex cursor-pointer items-center gap-3 rounded-xl p-2',
                  index === active && 'bg-surface-hover',
                )}
              >
                <ProductArt product={product} decorative className="size-12 shrink-0 rounded-md" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-body font-strong">{product.name}</span>
                  <span className="block truncate text-caption font-text text-muted">
                    {variant.sku} · {product.brand}
                  </span>
                </span>
                <Price price={variant.price} className="text-body font-strong" />
              </li>
            );
          })}
        </ul>
        {results.length === 0 ? (
          <p className="px-4 pt-3 pb-1 text-body font-text text-muted">No products match “{trimmed}”.</p>
        ) : null}
        <button
          type="button"
          onPointerDown={(event) => event.preventDefault()}
          onClick={() => goTo(`/products?q=${encodeURIComponent(trimmed)}`)}
          className="flex min-h-11 w-full items-center justify-between gap-2 border-t border-border px-4 text-body font-strong hover:bg-surface-hover [&_svg]:size-5"
        >
          <span className="truncate">See all results for “{trimmed}”</span>
          <ArrowForwardIcon />
        </button>
      </div>
    </form>
  );
}
