'use client';

import { LayoutGroup, motion } from 'motion/react';
import { useEffect, useId, useRef } from 'react';

import { cn } from '@/lib/cn';
import { spring } from '@/lib/motion';

/**
 * Tabs with a sliding indicator, from the admin UI kit: the marker glides to the chosen
 * tab. Scrolls sideways on small screens and keeps the active tab in view.
 *
 * - `role="tablist"` (default): ARIA tabs. Arrow keys, Home and End move between them;
 *   pair with <SlidePanels> and pass `idBase` to link tabs and panel.
 * - `role="group"`: toggle buttons with aria-pressed, for filters that aren't tabs
 *   (the category filter).
 *
 * variant `underline` (the product page), `pill` (a panel with a white marker), `ink`
 * (a panel with an ink marker) or `primary` (a panel with a yellow marker: the build
 * spec's category tabs, "active = yellow").
 *
 * @param {{
 *   tabs: Array<{ value: string, label: string, count?: number, icon?: import('react').ComponentType<{ className?: string }> }>,
 *   value: string,
 *   onChange: (value: string) => void,
 *   ariaLabel: string,
 *   variant?: 'underline' | 'pill' | 'ink' | 'primary',
 *   role?: 'tablist' | 'group',
 *   idBase?: string,
 *   fullWidth?: boolean,
 *   className?: string,
 * }} props
 */
export function Tabs({ tabs, value, onChange, ariaLabel, variant = 'pill', role = 'tablist', idBase, fullWidth = false, className }) {
  const groupId = useId();
  const listRef = useRef(null);
  const isTabs = role === 'tablist';

  useEffect(() => {
    const list = listRef.current;
    const active = list?.querySelector('[data-selected="true"]');
    if (!list || !active) return;
    // Scroll only the strip, never the page.
    const left = active.offsetLeft - list.offsetLeft;
    if (left < list.scrollLeft || left + active.offsetWidth > list.scrollLeft + list.clientWidth) {
      list.scrollTo({ left: left - 16, behavior: 'smooth' });
    }
  }, [value]);

  function onKeyDown(event) {
    if (!isTabs) return;
    const index = tabs.findIndex((t) => t.value === value);
    const keys = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = tabs[(keys[event.key] + tabs.length) % tabs.length];
    onChange(next.value);
    listRef.current?.querySelector(`[data-value="${CSS.escape(next.value)}"]`)?.focus();
  }

  const underline = variant === 'underline';
  // The underline strip runs the full width; its tabs only stretch with fullWidth.
  const wide = fullWidth || underline;

  return (
    <LayoutGroup id={groupId}>
      <div className={cn('relative max-w-full overflow-x-auto scrollbar-none', wide ? 'w-full' : 'w-fit', className)} ref={listRef}>
        <div
          role={role}
          aria-label={ariaLabel}
          onKeyDown={onKeyDown}
          className={cn(
            'flex',
            wide ? 'w-full min-w-max' : 'w-max',
            underline ? 'gap-1 border-b border-border' : 'gap-1 rounded-2xl bg-panel p-1',
          )}
        >
          {tabs.map((tab) => {
            const selected = tab.value === value;
            const Icon = tab.icon;
            return (
              <button
                key={tab.value}
                type="button"
                data-value={tab.value}
                data-selected={selected}
                {...(isTabs
                  ? {
                      role: 'tab',
                      id: idBase ? `${idBase}-tab-${tab.value}` : undefined,
                      'aria-controls': idBase ? `${idBase}-panel` : undefined,
                      'aria-selected': selected,
                      tabIndex: selected ? 0 : -1,
                    }
                  : { 'aria-pressed': selected })}
                onClick={() => onChange(tab.value)}
                className={cn(
                  'pressable relative inline-flex shrink-0 items-center justify-center gap-2 text-body font-strong whitespace-nowrap [&_svg]:size-5',
                  fullWidth && 'flex-1',
                  underline ? '-mb-px h-12 px-3' : 'h-11 rounded-xl px-4',
                  selected
                    ? variant === 'ink'
                      ? 'text-on-selected'
                      : variant === 'primary'
                        ? 'text-on-primary'
                        : 'text-fg'
                    : underline
                      ? 'text-muted hover:text-fg'
                      : 'text-fg hover:bg-surface-hover',
                )}
              >
                {selected ? (
                  <motion.span
                    layoutId="indicator"
                    transition={spring.snappy}
                    aria-hidden="true"
                    className={cn(
                      'absolute',
                      underline && 'inset-x-0 bottom-0 h-0.5 rounded-full bg-selected',
                      variant === 'pill' && 'inset-0 rounded-xl bg-surface shadow-card',
                      variant === 'ink' && 'inset-0 rounded-xl bg-selected',
                      variant === 'primary' && 'inset-0 rounded-xl bg-primary',
                    )}
                  />
                ) : null}
                {Icon ? <Icon className="relative" /> : null}
                <span className="relative">{tab.label}</span>
                {typeof tab.count === 'number' ? (
                  <span
                    className={cn(
                      'relative inline-grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-meta font-strong',
                      selected ? 'bg-primary text-on-primary' : 'bg-surface-press text-fg',
                    )}
                  >
                    {tab.count}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </LayoutGroup>
  );
}
