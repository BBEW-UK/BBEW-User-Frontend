'use client';

import { useId, useState } from 'react';

import { SlidePanels } from '@/components/ui/SlidePanels';
import { Tabs } from '@/components/ui/Tabs';

/**
 * Overview / Specifications / Counter tips (build spec 6), as ARIA tabs: arrow keys,
 * Home and End move between them. The underline slides to the chosen tab and the
 * content slides in from that side (the admin's tab indicator and directional slide).
 *
 * @param {{ product: import('@/lib/services/catalogue').Product, className?: string }} props
 */
export function ProductTabs({ product, className }) {
  const [active, setActive] = useState('overview');
  const id = useId();
  const tabs = [
    { value: 'overview', label: 'Overview', body: <p className="text-body">{product.line}</p> },
    {
      value: 'specifications',
      label: 'Specifications',
      body: (
        <table className="w-full text-body">
          <caption className="sr-only">Specifications of {product.name}</caption>
          <tbody className="divide-y divide-border">
            {[
              ['Brand', product.brand],
              ['Range', product.group],
              ...product.spec,
              ['Product codes', product.variants.map((v) => v.sku).join(', ')],
            ].map(([label, value]) => (
              <tr key={label}>
                <th scope="row" className="w-2/5 py-2.5 pr-4 text-left font-text text-muted">
                  {label}
                </th>
                <td className="py-2.5 font-strong">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ),
    },
    { value: 'tips', label: 'Counter tips', body: <p className="text-body">{product.tip}</p> },
  ];

  const index = tabs.findIndex((t) => t.value === active);

  return (
    <div className={className}>
      <Tabs
        tabs={tabs}
        value={active}
        onChange={setActive}
        variant="underline"
        ariaLabel="Product information"
        idBase={id}
      />
      <SlidePanels index={index} panelKey={active} id={`${id}-panel`} labelledBy={`${id}-tab-${active}`} className="pt-5">
        {tabs[index].body}
      </SlidePanels>
    </div>
  );
}
