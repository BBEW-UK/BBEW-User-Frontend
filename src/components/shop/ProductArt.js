import {
  AttachFileIcon,
  CableIcon,
  DetectorSmokeIcon,
  HexagonIcon,
  HighlightIcon,
  ModeFanIcon,
  NestCamOutdoorIcon,
  TurnSharpRightIcon,
  WbIncandescentIcon,
} from '@/components/icons';
import { cn } from '@/lib/cn';

const ICONS = {
  cable: CableIcon,
  highlight: HighlightIcon,
  smoke: DetectorSmokeIcon,
  hexagon: HexagonIcon,
  clip: AttachFileIcon,
  bend: TurnSharpRightIcon,
  bulb: WbIncandescentIcon,
  camera: NestCamOutdoorIcon,
  fan: ModeFanIcon,
};

/**
 * A product's picture. The photos named in the build spec are not in the project yet
 * (docs/MISSING_ASSETS.md), so this draws a neutral placeholder with the product's
 * icon in the same frame. Swap in next/image here when the photos arrive.
 *
 * @param {{ product: { icon: string, caption: string }, className?: string, iconClassName?: string, decorative?: boolean }} props
 */
export function ProductArt({ product, className, iconClassName, decorative = false }) {
  const Icon = ICONS[product.icon] ?? CableIcon;
  return (
    <div
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : product.caption}
      className={cn('grid place-items-center overflow-hidden bg-panel text-muted', className)}
    >
      <Icon strokeWidth={1.25} className={cn('size-2/5', iconClassName)} />
    </div>
  );
}
