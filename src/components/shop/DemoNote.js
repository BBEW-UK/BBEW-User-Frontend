import { IS_MOCK } from '@/lib/config';
import { cn } from '@/lib/cn';

import { VatLabel } from './Price';

/**
 * "Example products and prices · Excl. VAT" (build spec `.demo`). The "Example" wording
 * only shows in mock mode, where the products and prices are the demo catalogue.
 *
 * @param {{ children?: import('react').ReactNode, className?: string }} props
 */
export function DemoNote({ children, className }) {
  return (
    <p className={cn('text-body font-text text-muted', className)}>
      {children ?? (IS_MOCK ? 'Example products and prices' : 'Prices shown')} · <VatLabel />
    </p>
  );
}
