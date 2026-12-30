'use client';

import { AddIcon, CheckIcon } from '@/components/icons';
import { iconButtonClass } from '@/components/ui/button';
import { IconSwap } from '@/components/ui/IconSwap';
import { useBriefly } from '@/lib/hooks/useBriefly';
import { useShop } from '@/lib/shop/ShopProvider';

/** The yellow + on the hero's hotspot card: adds the product's first option. */
export function HotspotAdd({ productId, label }) {
  const { add } = useShop();
  const [added, flashAdded] = useBriefly();
  return (
    <button
      type="button"
      onClick={() => {
        add(productId, 0, 1);
        flashAdded();
      }}
      aria-label={label}
      className={iconButtonClass({ variant: 'yellow', round: true })}
    >
      <IconSwap icon={added ? CheckIcon : AddIcon} iconKey={added ? 'added' : 'add'} className="size-6" />
    </button>
  );
}
