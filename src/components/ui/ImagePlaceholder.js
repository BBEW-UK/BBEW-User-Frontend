import { cn } from '@/lib/cn';

/**
 * Stands in for a photo that is not in the project yet (docs/MISSING_ASSETS.md): a
 * neutral surface with an icon, in the photo's frame, described for screen readers as
 * the photo would be.
 *
 * @param {{ icon: import('react').ComponentType<{ className?: string, strokeWidth?: number }>, label: string, className?: string, iconClassName?: string }} props
 */
export function ImagePlaceholder({ icon: Icon, label, className, iconClassName }) {
  return (
    <div role="img" aria-label={label} className={cn('grid place-items-center overflow-hidden', className)}>
      <Icon strokeWidth={1.25} className={cn('size-24 opacity-40', iconClassName)} />
    </div>
  );
}
