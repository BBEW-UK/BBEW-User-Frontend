'use client';

import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useState } from 'react';

import { ArrowForwardIcon, ChevronLeftIcon, ChevronRightIcon } from '@/components/icons';
import { Price, VatLabel } from '@/components/shop/Price';
import { ProductArt } from '@/components/shop/ProductArt';
import { buttonClass, iconButtonClass } from '@/components/ui/button';
import { cn } from '@/lib/cn';
import { IS_MOCK } from '@/lib/config';
import { ease, slideVariants } from '@/lib/motion';

/**
 * Featured range (build spec 4.2): a yellow panel that steps through featured products.
 * Each slide has the product's name and options, its picture, and a frosted
 * specifications card whose code and price follow the chosen option. The arrows, the
 * dots and a sideways swipe change slide; slides move in from the side you're heading
 * towards (the admin's directional slide).
 *
 * @param {{ products: import('@/lib/services/catalogue').Product[] }} props
 */
export function Showcase({ products }) {
  const [{ slide, direction }, setPosition] = useState({ slide: 0, direction: 0 });
  const [picked, setPicked] = useState(/** @type {Record<string, number>} */ ({}));
  if (products.length === 0) return null;

  const product = products[slide];
  const variantIndex = picked[product.id] ?? 0;
  const variant = product.variants[variantIndex];
  const go = (next, dir = next > slide ? 1 : -1) =>
    setPosition({ slide: (next + products.length) % products.length, direction: dir });

  return (
    <section
      data-theme="light"
      aria-roledescription="carousel"
      aria-labelledby="featured-title"
      className="animate-appear rounded-3xl bg-primary p-6 text-on-primary sm:p-10 lg:min-h-hero"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p id="featured-title" className="text-h5">
          Featured range
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => go(slide - 1, -1)}
            aria-label="Previous product"
            className={iconButtonClass({ variant: 'glass', round: true })}
          >
            <ChevronLeftIcon />
          </button>
          <div className="flex items-center">
            {products.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => i !== slide && go(i)}
                aria-label={`Show ${p.name} (${i + 1} of ${products.length})`}
                aria-current={i === slide ? 'true' : undefined}
                className="pressable grid size-11 place-items-center pointer-fine:size-7"
              >
                <span
                  className={cn(
                    'block size-2 rounded-full transition-[background-color,transform] duration-150 ease-brand',
                    i === slide ? 'scale-125 bg-ink' : 'bg-ink/30 hover:bg-ink/60',
                  )}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(slide + 1, 1)}
            aria-label="Next product"
            className={iconButtonClass({ variant: 'glass', round: true })}
          >
            <ChevronRightIcon />
          </button>
        </div>
      </div>

      <div className="overflow-x-clip">
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.div
            key={product.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: ease.brand }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            dragSnapToOrigin
            onDragEnd={(_event, info) => {
              if (info.offset.x < -80 || info.velocity.x < -500) go(slide + 1, 1);
              else if (info.offset.x > 80 || info.velocity.x > 500) go(slide - 1, -1);
            }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${slide + 1} of ${products.length}: ${product.name}`}
            className="mt-6 grid touch-pan-y items-center gap-6 md:grid-cols-2 lg:mt-8 lg:grid-cols-showcase lg:gap-8"
          >
            <div className="space-y-4">
              <h2 className="text-h1-product">{product.name}</h2>
              <p className="text-h4 font-text">{product.caption}</p>
              <div role="radiogroup" aria-label={product.ask} className="flex flex-wrap gap-2 pt-1">
                {product.variants.map((v) => (
                  <button
                    key={v.sku}
                    type="button"
                    role="radio"
                    aria-checked={v.index === variantIndex}
                    onClick={() => setPicked((all) => ({ ...all, [product.id]: v.index }))}
                    className={cn(
                      'pressable inline-flex h-11 items-center rounded-xl px-4 text-body font-strong',
                      v.index === variantIndex ? 'bg-ink text-on-ink' : 'glass-soft border border-glass-border text-on-primary hover:bg-surface',
                    )}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            <ProductArt
              product={product}
              className="order-first mx-auto aspect-square w-full max-w-xs bg-transparent text-on-primary md:order-none md:col-span-2 md:max-w-sm lg:col-span-1"
              iconClassName="size-3/5"
            />

            {/* Frosted: the yellow panel shows through the blur (owner's request). */}
            <div className="glass-soft rounded-2xl border border-glass-border p-5 text-fg shadow-glass sm:p-6 md:col-start-2 md:row-start-1 lg:col-start-auto lg:row-start-auto">
              {/* Phones: a strip of three columns (spec 10A); from sm: rows with the label
                  above the value, as in the reference. */}
              <dl className="grid grid-cols-3 divide-x divide-ink/40 text-body sm:block sm:divide-x-0 sm:divide-y">
                {[
                  ['Brand', product.brand],
                  [product.ask, variant.label],
                  ['Product code', variant.sku],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex min-w-0 flex-col gap-0.5 px-2 first:pl-0 last:pr-0 sm:px-0 sm:py-3 sm:first:pt-0"
                  >
                    <dt className="truncate text-caption font-text text-muted sm:text-body">{label}</dt>
                    <dd className="truncate font-strong sm:text-h4">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 flex flex-wrap items-baseline gap-x-2 border-t border-ink/40 pt-4">
                <Price price={variant.price} className="font-title text-h2" />
                <span className="text-caption font-text text-muted">
                  {IS_MOCK ? 'Example · ' : ''}
                  <VatLabel /> · {variant.unitLabel}
                </span>
              </p>
              <Link href={`/products/${product.id}`} className={buttonClass({ variant: 'dark', block: true, className: 'mt-5' })}>
                View product
                <ArrowForwardIcon />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
