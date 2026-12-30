'use client';

import { useState } from 'react';

import { AddIcon, RemoveIcon } from '@/components/icons';
import { cn } from '@/lib/cn';

/**
 * − quantity + (build spec 6). The minus button is disabled at the minimum. The number
 * can also be typed; it is applied when the field loses focus or Enter is pressed.
 *
 * @param {{ value: number, onChange: (value: number) => void, min?: number, max?: number,
 *   label: string, size?: 'md' | 'sm', className?: string }} props
 */
export function QtyStepper({ value, onChange, min = 1, max = 999, label, size = 'md', className }) {
  const [draft, setDraft] = useState(null);
  const clamp = (n) => Math.min(max, Math.max(min, Math.trunc(n) || min));
  const commit = () => {
    if (draft !== null) onChange(clamp(Number(draft)));
    setDraft(null);
  };
  const button =
    'pressable inline-grid shrink-0 place-items-center rounded-md text-fg hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-35 [&_svg]:size-5';

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        'inline-flex items-center rounded-lg border border-border bg-surface',
        size === 'md' ? 'h-12' : 'h-11',
        className,
      )}
    >
      <button
        type="button"
        className={cn(button, 'size-11')}
        onClick={() => onChange(clamp(value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <RemoveIcon />
      </button>
      <input
        type="text"
        inputMode="numeric"
        aria-label="Quantity"
        className="w-10 bg-transparent text-center text-body font-strong outline-none focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-focus"
        value={draft ?? String(value)}
        onChange={(event) => setDraft(event.target.value.replace(/\D/g, '').slice(0, 3))}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            event.preventDefault();
            commit();
          }
        }}
      />
      <button
        type="button"
        className={cn(button, 'size-11')}
        onClick={() => onChange(clamp(value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <AddIcon />
      </button>
    </div>
  );
}
