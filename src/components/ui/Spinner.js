import { ProgressActivityIcon } from '@/components/icons';
import { cn } from '@/lib/cn';

/**
 * A turning circle for work in progress. Give the button `aria-busy` or pass `label`.
 *
 * @param {{ className?: string, label?: string }} props
 */
export function Spinner({ className, label }) {
  return (
    <>
      <ProgressActivityIcon className={cn('size-5 animate-spin', className)} />
      {label ? <span className="sr-only">{label}</span> : null}
    </>
  );
}
