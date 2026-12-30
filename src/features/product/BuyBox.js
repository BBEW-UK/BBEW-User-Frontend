'use client';

import { useId, useState } from 'react';

import { CheckIcon, ErrorIcon, ShoppingCartIcon } from '@/components/icons';
import { OtherPrice, Price, VatLabel } from '@/components/shop/Price';
import { buttonClass } from '@/components/ui/button';
import { IconSwap } from '@/components/ui/IconSwap';
import { QtyStepper } from '@/components/ui/QtyStepper';
import { cn } from '@/lib/cn';
import { IS_MOCK } from '@/lib/config';
import { useBriefly } from '@/lib/hooks/useBriefly';
import { useShop } from '@/lib/shop/ShopProvider';
import { useQuote } from '@/lib/shop/useQuote';

/**
 * The product's buy box (build spec 6): brand and code, title, price in both VAT modes,
 * option chips (plus "Other length" where the product allows a custom value), quantity
 * with a running total, and Add to basket. The code and price follow the option.
 *
 * @param {{ product: import('@/lib/services/catalogue').Product }} props
 */
export function BuyBox({ product }) {
  const { add, addCustom } = useShop();
  const [variantIndex, setVariantIndex] = useState(0);
  const [other, setOther] = useState(false);
  const [otherText, setOtherText] = useState('');
  const [otherError, setOtherError] = useState(false);
  const [qty, setQty] = useState(1);
  const id = useId();

  const variant = product.variants[variantIndex];
  const { quote } = useQuote(other ? [] : [{ productId: product.id, variant: variantIndex, qty }]);
  const total = !other ? quote?.lines[0]?.total : undefined;

  const chip = (selected) =>
    cn(
      'pressable inline-flex h-11 items-center rounded-xl border px-4 text-body font-strong',
      selected ? 'border-selected bg-selected text-on-selected' : 'border-border bg-surface text-fg hover:bg-surface-hover',
    );

  const [added, flashAdded] = useBriefly();

  const addToBasket = () => {
    if (other) {
      if (!otherText.trim()) {
        setOtherError(true);
        document.getElementById(`${id}-other`)?.focus();
        return;
      }
      addCustom(`${product.name}, ${otherText.trim()} (${product.code})`, qty);
      flashAdded();
      return;
    }
    add(product.id, variantIndex, qty);
    flashAdded();
  };

  return (
    <div>
      <p className="flex items-center gap-2 text-body font-strong text-muted">
        {product.brand}
        <span aria-hidden="true" className="h-4 w-px bg-border-strong" />
        <span>{other ? `${product.code} (to confirm)` : variant.sku}</span>
      </p>
      <h1 className="mt-2 text-h1-product">{product.name}</h1>
      <p className="mt-2 text-h4 font-text text-muted">{product.desc}</p>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        {other ? (
          <div>
            <p className="text-h3">Priced at the counter</p>
            <p className="text-body font-text text-muted">We’ll price a custom {product.ask.toLowerCase()} for you.</p>
          </div>
        ) : (
          <>
            <p className="flex flex-wrap items-baseline gap-x-3">
              <Price price={variant.price} className="font-title text-h2" />
              <span className="text-body font-text text-muted">
                <VatLabel /> · {variant.unitLabel}
              </span>
            </p>
            <OtherPrice price={variant.price} className="text-body font-text text-muted" />
          </>
        )}
      </div>

      <div className="mt-6 border-t border-border pt-6">
        <fieldset>
          <legend className="text-label">{product.ask}</legend>
          <div role="radiogroup" aria-label={product.ask} className="mt-3 flex flex-wrap gap-2">
            {product.variants.map((v) => (
              <button
                key={v.sku}
                type="button"
                role="radio"
                aria-checked={!other && v.index === variantIndex}
                onClick={() => {
                  setOther(false);
                  setVariantIndex(v.index);
                }}
                className={chip(!other && v.index === variantIndex)}
              >
                {v.label}
              </button>
            ))}
            {product.custom ? (
              <button
                type="button"
                role="radio"
                aria-checked={other}
                onClick={() => setOther(true)}
                className={chip(other)}
              >
                {product.custom}
              </button>
            ) : null}
          </div>
        </fieldset>

        {other ? (
          <div className="mt-4">
            <label htmlFor={`${id}-other`} className="text-h6">
              {product.custom}
            </label>
            <input
              id={`${id}-other`}
              value={otherText}
              onChange={(event) => {
                setOtherText(event.target.value.slice(0, 40));
                setOtherError(false);
              }}
              placeholder={product.placeholder}
              aria-invalid={otherError || undefined}
              aria-describedby={otherError ? `${id}-other-error` : undefined}
              className={cn(
                'mt-2 h-11 w-full max-w-xs rounded-md border bg-surface px-3 text-body placeholder:text-muted',
                otherError ? 'border-danger' : 'border-border-strong',
              )}
            />
            {otherError ? (
              <p id={`${id}-other-error`} className="mt-2 flex items-center gap-1.5 text-body font-text text-danger">
                <ErrorIcon className="size-5" />
                Enter the {product.ask.toLowerCase()} you need.
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="mt-6 flex items-baseline justify-between gap-4">
          <p className="text-label">Quantity</p>
          {total ? (
            <p className="text-body font-text text-muted" aria-live="polite">
              Total <Price price={total} className="text-body font-strong text-fg" /> <VatLabel />
            </p>
          ) : null}
        </div>
        {/* Side by side at every width (spec 10A): the button fills what the stepper leaves. */}
        <div className="mt-3 flex gap-2 sm:gap-3">
          <QtyStepper value={qty} onChange={setQty} label={`Quantity of ${product.name}`} />
          <button
            type="button"
            onClick={addToBasket}
            className={buttonClass({ variant: 'yellow', className: 'min-w-0 flex-1 text-add-to-list' })}
          >
            <IconSwap icon={added ? CheckIcon : ShoppingCartIcon} iconKey={added ? 'added' : 'add'} />
            {added ? 'Added' : 'Add to basket'}
          </button>
        </div>
        <p className="mt-3 text-caption font-text text-muted">
          {IS_MOCK ? 'Example price. ' : ''}Ask the team to confirm stock and pricing.
        </p>
      </div>
    </div>
  );
}
