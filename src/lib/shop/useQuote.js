'use client';

import { useResource } from '@/lib/hooks/useResource';
import { pricingService } from '@/lib/services/pricing';

/**
 * Totals for some basket-style lines from the pricing service. Keeps the previous totals
 * on screen while new ones load.
 *
 * @param {Array<{ productId?: string, variant?: number, qty: number }>} lines
 * @returns {{ quote: import('@/lib/services/pricing').Quote | undefined, loading: boolean, error: unknown }}
 */
export function useQuote(lines) {
  const key = JSON.stringify(lines.map((l) => [l.productId ?? null, l.variant ?? null, l.qty]));
  const { data, loading, error } = useResource(
    () =>
      pricingService.quote(
        lines.map(({ productId, variant, qty }) => ({ productId, variant, qty })),
      ),
    [key],
  );
  return { quote: data, loading, error };
}
