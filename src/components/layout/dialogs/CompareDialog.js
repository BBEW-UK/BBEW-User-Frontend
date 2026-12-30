'use client';

import Link from 'next/link';
import { useId } from 'react';

import { AddIcon, CloseIcon, ViewColumnIcon } from '@/components/icons';
import { Price, VatLabel } from '@/components/shop/Price';
import { ProductArt } from '@/components/shop/ProductArt';
import { buttonClass, iconButtonClass } from '@/components/ui/button';
import { Dialog, DialogHeader } from '@/components/ui/Dialog';
import { Select } from '@/components/ui/Select';
import { useShop } from '@/lib/shop/ShopProvider';

/**
 * Compare products (build spec 7.3): up to three side by side, with brand, code, price
 * and every specification row any of them has. A select adds another product.
 */
export function CompareDialog() {
  const { catalogue, compare, maxCompare, removeCompare, addCompare, add, dialog, closeDialog } = useShop();
  const open = dialog?.name === 'compare';
  const id = useId();
  const titleId = `${id}-title`;

  const products = compare.map((productId) => catalogue?.byId[productId]).filter(Boolean);
  const specLabels = [...new Set(products.flatMap((p) => p.spec.map(([label]) => label)))];
  const others = (catalogue?.products ?? []).filter((p) => !compare.includes(p.id));
  const full = products.length >= maxCompare;

  const cell = 'border-t border-border px-3 py-3 text-left align-top text-body';

  return (
    <Dialog open={open} onClose={closeDialog} labelledBy={titleId} variant="wide">
      <DialogHeader id={titleId} title="Compare products" onClose={closeDialog} tone="primary" />
      <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
        {products.length === 0 ? (
          <div className="rounded-2xl bg-panel p-6 text-center">
            <ViewColumnIcon className="mx-auto size-8 text-muted" />
            <h3 className="mt-2 text-h3">Nothing to compare yet</h3>
            <p className="mt-2 text-body text-muted">
              Use the compare button on a product, or pick one below. You can compare up to {maxCompare}.
            </p>
          </div>
        ) : (
          <div className="relative overflow-x-auto">
            <table className="w-full min-w-xl border-collapse">
              <caption className="sr-only">Products side by side</caption>
              <thead>
                <tr>
                  <td className="w-32" />
                  {products.map((p) => {
                    const v = p.variants[0];
                    return (
                      <th key={p.id} scope="col" className="px-3 pb-4 text-left align-top font-normal">
                        <div className="relative">
                          <ProductArt product={p} className="aspect-square w-full max-w-40 rounded-xl" />
                          <button
                            type="button"
                            onClick={() => removeCompare(p.id)}
                            aria-label={`Remove ${p.name} from compare`}
                            className={iconButtonClass({ variant: 'glass', round: true, className: 'absolute top-2 right-2 [&_svg]:size-5' })}
                          >
                            <CloseIcon />
                          </button>
                        </div>
                        <Link href={`/products/${p.id}`} onClick={closeDialog} className="mt-3 block text-h4 hover:underline">
                          {p.name}
                        </Link>
                        <Price price={v.price} className="mt-1 block text-h4" />
                        <span className="block text-caption font-text text-muted">
                          <VatLabel /> · {v.label}, {v.unitLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => add(p.id, 0, 1)}
                          className={buttonClass({ variant: 'yellow', size: 'sm', className: 'mt-3' })}
                        >
                          <AddIcon />
                          Add {v.label}
                        </button>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className={`${cell} font-strong`}>
                    Brand
                  </th>
                  {products.map((p) => (
                    <td key={p.id} className={cell}>
                      {p.brand}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className={`${cell} font-strong`}>
                    Product codes
                  </th>
                  {products.map((p) => (
                    <td key={p.id} className={cell}>
                      {p.variants.map((v) => v.sku).join(', ')}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className={`${cell} font-strong`}>
                    Options
                  </th>
                  {products.map((p) => (
                    <td key={p.id} className={cell}>
                      {p.ask}: {p.variants.map((v) => v.label).join(', ')}
                    </td>
                  ))}
                </tr>
                {specLabels.map((label) => (
                  <tr key={label}>
                    <th scope="row" className={`${cell} font-strong`}>
                      {label}
                    </th>
                    {products.map((p) => (
                      <td key={p.id} className={cell}>
                        {p.spec.find(([l]) => l === label)?.[1] ?? '—'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div>
          <p id={`${id}-add-label`} className="text-h6">
            Add a product to compare
          </p>
          <Select
            id={`${id}-add`}
            aria-labelledby={`${id}-add-label`}
            title="Add a product to compare"
            className="mt-2 w-full max-w-sm"
            value=""
            disabled={full || others.length === 0}
            onChange={(event) => event.target.value && addCompare(event.target.value)}
            options={[
              { value: '', label: full ? `Comparing ${maxCompare} products (the most)` : 'Choose a product', disabled: true },
              ...others.map((p) => ({ value: p.id, label: `${p.name} (${p.brand})` })),
            ]}
          />
        </div>
      </div>
    </Dialog>
  );
}
