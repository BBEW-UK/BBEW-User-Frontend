'use client';

import Link from 'next/link';
import { useState } from 'react';

import { CategoryTabs } from '@/components/shop/CategoryTabs';
import { ArrowForwardIcon } from '@/components/icons';
import { DemoNote } from '@/components/shop/DemoNote';
import { ProductGrid } from '@/components/shop/ProductGrid';
import { buttonClass } from '@/components/ui/button';

const SHOWN = 4;

/**
 * Trade essentials (build spec 4.4): four product cards with category tabs that filter
 * them, and View all products.
 *
 * @param {{ categories: { id: string, name: string, icon: string }[], products: import('@/lib/services/catalogue').Product[] }} props
 *   `products` in the order to show them (essentials first).
 */
export function Essentials({ categories, products }) {
  const [category, setCategory] = useState('all');
  const shown = products.filter((p) => category === 'all' || p.category.id === category).slice(0, SHOWN);

  return (
    <section aria-labelledby="essentials-title" className="mx-auto max-w-page px-page pt-section">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 id="essentials-title" className="text-h2">
            Trade essentials
          </h2>
          <DemoNote className="mt-2" />
        </div>
        <CategoryTabs categories={categories} value={category} onChange={setCategory} label="Filter trade essentials" />
      </div>

      <ProductGrid products={shown} className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6" />

      <div className="mt-10 flex justify-center">
        <Link
          href={category === 'all' ? '/products' : `/products?cat=${category}`}
          className={buttonClass({ variant: 'outline' })}
        >
          View all products
          <ArrowForwardIcon />
        </Link>
      </div>
    </section>
  );
}
