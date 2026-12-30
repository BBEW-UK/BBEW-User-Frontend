'use client';

import { GridViewIcon } from '@/components/icons';
import { Tabs } from '@/components/ui/Tabs';

import { CATEGORY_ICONS } from './categoryIcons';

/**
 * All products / Electrical / Lighting / Security & fire (build spec 4.4 and 5): a pill
 * group of toggle buttons that filters a product grid, each with its icon. The yellow
 * marker ("active = yellow") glides to the chosen category (the admin's tab indicator).
 *
 * @param {{ categories: { id: string, name: string, icon: string }[], value: string,
 *   onChange: (id: string) => void, label: string, className?: string }} props
 */
export function CategoryTabs({ categories, value, onChange, label, className }) {
  const tabs = [
    { value: 'all', label: 'All products', icon: GridViewIcon },
    ...categories.map((c) => ({ value: c.id, label: c.name, icon: CATEGORY_ICONS[c.icon] })),
  ];
  return <Tabs tabs={tabs} value={value} onChange={onChange} ariaLabel={label} role="group" variant="primary" className={className} />;
}
