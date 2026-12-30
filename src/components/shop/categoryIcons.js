import { BoltIcon, LightbulbIcon, ShieldIcon } from '@/components/icons';

/** Each category's icon (the catalogue's `icon` key), shared by the rail, mega menu and tabs. */
export const CATEGORY_ICONS = { bolt: BoltIcon, lightbulb: LightbulbIcon, shield: ShieldIcon };

/** The icon for a category's `icon` key, or nothing for an unknown key. */
export function CategoryIcon({ name, className }) {
  const Icon = CATEGORY_ICONS[name];
  return Icon ? <Icon className={className} /> : null;
}
