'use client';

import { AnimatePresence, motion } from 'motion/react';

import { cn } from '@/lib/cn';
import { spring } from '@/lib/motion';

import { ProductCard } from './ProductCard';

/**
 * Product cards that keep their identity when the list changes (the admin's animated
 * sorting): sorting glides each card to its new place, filtered-out cards shrink away
 * and new ones grow in. Only the wrapper has `layout`, never the small buttons inside
 * a card (docs/known-issues.md).
 *
 * @param {{ products: import('@/lib/services/catalogue').Product[], layout?: 'grid' | 'list', className?: string }} props
 */
export function ProductGrid({ products, layout = 'grid', className }) {
  return (
    <div className={className}>
      <AnimatePresence mode="popLayout" initial={false}>
        {products.map((product) => (
          <motion.div
            key={product.id}
            layout
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
            transition={spring.layout}
            className={cn('min-w-0', layout === 'grid' && 'flex')}
          >
            <ProductCard product={product} layout={layout} className={layout === 'grid' ? 'w-full' : undefined} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
