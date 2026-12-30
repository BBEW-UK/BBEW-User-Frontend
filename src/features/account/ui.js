'use client';

import { LayoutGroup, motion } from 'motion/react';
import Link from 'next/link';
import { useId } from 'react';

import { ArrowBackIcon, CheckCircleIcon, ErrorIcon, InfoIcon } from '@/components/icons';
import { Logo } from '@/components/layout/Logo';
import { ProductArt } from '@/components/shop/ProductArt';
import { buttonClass } from '@/components/ui/button';
import { Dialog, DialogHeader } from '@/components/ui/Dialog';
import { NumberCounter } from '@/components/ui/NumberCounter';
import { cn } from '@/lib/cn';
import { spring } from '@/lib/motion';
import { useShop } from '@/lib/shop/ShopProvider';

/*
 * Building blocks for the customer account screens (Stitch 021–077, 100), translated
 * with the map in docs/design-system.md:
 *
 * - cards: `rounded-lg border border-outline bg-surface p-6`, no shadow → Panel
 * - page title: `text-headline-md` → H1 at `text-h2`; card titles `text-title-md` → `text-h5`
 * - body copy: `text-body-md` → `text-body font-text`, `text-body-sm` → `text-caption font-text`
 * - meta and pills: `text-label-xs` → `text-meta font-strong`
 * - links: `text-label-sm font-semibold underline` → panelLinkClass
 */

/** Underlined text link in a card header or table row; a 44px target that doesn't grow the row. */
export const panelLinkClass =
  'pressable -my-3 inline-flex min-h-11 items-center text-meta font-strong text-fg underline underline-offset-4 hover:decoration-2';

/** Muted secondary link (the dashboard's "Reorder" beside "View"). */
export const quietLinkClass =
  'pressable -my-3 inline-flex min-h-11 items-center text-meta font-strong text-muted hover:text-fg';

/**
 * Page heading row: optional uppercase eyebrow, H1, subtitle, and actions or pills on the right.
 *
 * @param {{ eyebrow?: string, title: import('react').ReactNode, subtitle?: import('react').ReactNode,
 *   actions?: import('react').ReactNode, align?: 'end' | 'start', className?: string }} props
 */
export function AccountHeader({ eyebrow, title, subtitle, actions, align = 'end', className }) {
  return (
    <div
      className={cn(
        'animate-appear flex flex-wrap justify-between gap-4',
        align === 'start' ? 'items-start' : 'items-end',
        className,
      )}
    >
      <div className="min-w-0 space-y-1">
        {eyebrow ? <p className="text-meta font-strong uppercase tracking-widest text-muted">{eyebrow}</p> : null}
        <h1 className="text-h2 text-pretty text-fg">{title}</h1>
        {subtitle ? <p className="max-w-prose text-body font-text text-pretty text-muted">{subtitle}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

/**
 * The bar above detail and flow screens (the Stitch header's "← All Orders" button and
 * page actions; the storefront keeps its own site header).
 *
 * Pass `onClick` instead of `href` to step back within the page.
 *
 * @param {{ href?: string, onClick?: () => void, label: string, children?: import('react').ReactNode }} props
 */
export function BackBar({ href, onClick, label, children }) {
  const className = buttonClass({ variant: 'outline', size: 'sm' });
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      {href ? (
        <Link href={href} className={className}>
          <ArrowBackIcon />
          {label}
        </Link>
      ) : (
        <button type="button" onClick={onClick} className={className}>
          <ArrowBackIcon />
          {label}
        </button>
      )}
      {children ? <div className="flex flex-wrap items-center gap-2">{children}</div> : null}
    </div>
  );
}

const STACK = { 3: 'space-y-3', 4: 'space-y-4', 5: 'space-y-5', 6: 'space-y-6', none: '' };

const PADDING = {
  md: 'p-5 sm:p-6',
  lg: 'p-5 sm:p-6 lg:p-8',
  none: '',
};

/**
 * A white bordered card with an optional title row.
 *
 * @param {{ title?: import('react').ReactNode, description?: import('react').ReactNode,
 *   action?: import('react').ReactNode, padding?: keyof typeof PADDING, stack?: keyof typeof STACK,
 *   ruled?: boolean, as?: 'section' | 'aside' | 'div', className?: string, children?: import('react').ReactNode }} props
 *   `ruled` draws the rule under the title and description (`border-b pb-3` in 070, 071, 100).
 */
export function Panel({ title, description, action, padding = 'md', stack = 4, ruled = false, as: Tag = 'section', className, children }) {
  const headingId = useId();
  return (
    <Tag
      aria-labelledby={title && Tag !== 'div' ? headingId : undefined}
      className={cn('animate-appear min-w-0 rounded-lg border border-border bg-surface', STACK[stack], PADDING[padding], className)}
    >
      {title || action || description ? (
        <div className={cn('space-y-1', padding === 'none' && 'px-5 pt-5 sm:px-6 sm:pt-6', ruled && 'border-b border-border pb-3')}>
          {title || action ? (
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
              {title ? (
                <h2 id={headingId} className="text-h5 text-balance text-fg">
                  {title}
                </h2>
              ) : null}
              {action}
            </div>
          ) : null}
          {description ? <p className="text-caption font-text text-pretty text-muted">{description}</p> : null}
        </div>
      ) : null}
      {children}
    </Tag>
  );
}

/**
 * The row of white figure tiles (dashboard 021/022). Values count up (admin UI kit);
 * `undefined` shows a placeholder while loading.
 *
 * @param {{ label: string, items: { id: string, label: string, value: number | undefined, href?: string }[] }} props
 */
export function StatGrid({ label, items }) {
  return (
    <ul aria-label={label} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => {
        const body = (
          <>
            <span className="block text-meta font-medium text-muted">{item.label}</span>
            <span className="mt-1 block font-title text-h2 text-fg">
              {item.value === undefined ? (
                <span className="block h-10 w-12 animate-pulse rounded-md bg-panel" />
              ) : (
                <NumberCounter value={item.value} />
              )}
            </span>
          </>
        );
        const tile = 'block h-full rounded-lg border border-border bg-surface p-5';
        return (
          <li key={item.id} className="animate-appear min-w-0">
            {item.href ? (
              <Link href={item.href} className={cn(tile, 'pressable transition-colors duration-150 ease-brand hover:border-selected')}>
                {body}
              </Link>
            ) : (
              <div className={tile}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Filter pills (orders 023–029, quotations 034): white outlined pills, the chosen one
 * filled with the `selected` marker, which slides between them. 36px tall with a 44px
 * tap area.
 *
 * @param {{ label: string, options: { value: string, label: string }[], value: string,
 *   onChange: (value: string) => void, className?: string }} props
 */
export function FilterChips({ label, options, value, onChange, className }) {
  const groupId = useId();
  return (
    <LayoutGroup id={groupId}>
      <div role="group" aria-label={label} className={cn('flex flex-wrap gap-x-1.5 gap-y-2', className)}>
        {options.map((option) => {
          const active = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option.value)}
              className={cn(
                'pressable relative inline-flex h-9 items-center rounded-full border px-3.5 text-caption font-strong whitespace-nowrap before:absolute before:-inset-y-1 before:inset-x-0',
                active ? 'border-transparent text-on-selected' : 'border-border bg-surface text-fg hover:bg-surface-hover',
              )}
            >
              {active ? (
                <motion.span
                  layoutId="account-chip"
                  transition={spring.snappy}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-selected"
                />
              ) : null}
              <span className="relative">{option.label}</span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}

/**
 * One label / value line in a summary (totals, delivery dates).
 *
 * @param {{ label: import('react').ReactNode, children: import('react').ReactNode,
 *   tone?: 'muted' | 'label' | 'total', divider?: boolean }} props
 *
 * - muted: both sides secondary (order totals)
 * - label: label in main text, value secondary (timeline dates)
 * - total: the bold total line
 */
export function Row({ label, children, tone = 'muted', divider = false }) {
  return (
    <div
      className={cn(
        'flex justify-between gap-4',
        divider && 'border-t border-border pt-2',
        tone === 'total' ? 'text-h5 text-fg' : 'text-caption font-text',
        tone === 'muted' && 'text-muted',
      )}
    >
      <dt className={cn(tone === 'label' && 'font-medium text-fg')}>{label}</dt>
      <dd className={cn('text-right', tone === 'label' && 'text-muted')}>{children}</dd>
    </div>
  );
}

const THUMB = { sm: 'size-12', md: 'size-14', lg: 'size-16' };

/**
 * A product's picture in an order or basket line, looked up in the shop catalogue
 * (placeholder art until the photos arrive, docs/MISSING_ASSETS.md).
 *
 * @param {{ productId?: string, size?: keyof typeof THUMB }} props
 */
export function ItemThumb({ productId, size = 'lg' }) {
  const { catalogue } = useShop();
  const product = productId ? catalogue?.products?.find((p) => p.id === productId) : null;
  const className = cn('shrink-0 rounded-lg border border-border', THUMB[size]);
  if (!product) return <span aria-hidden="true" className={cn(className, 'block bg-panel')} />;
  return <ProductArt product={product} decorative className={className} />;
}

const NOTICE = {
  info: 'border-border bg-panel text-muted',
  plain: 'border-border bg-surface text-fg',
  active: 'border-primary bg-primary-soft text-fg',
  success: 'border-success bg-surface text-success',
  danger: 'border-danger bg-surface text-danger',
};
const NOTICE_ICON = { info: InfoIcon, plain: InfoIcon, active: InfoIcon, success: CheckCircleIcon, danger: ErrorIcon };

/**
 * A bordered message box (validation errors, "what stays untouched", policy notes).
 * Errors carry an icon as well as colour.
 *
 * @param {{ tone?: keyof typeof NOTICE, title?: import('react').ReactNode, icon?: boolean,
 *   role?: string, className?: string, children?: import('react').ReactNode }} props
 */
export function Notice({ tone = 'info', title, icon = tone === 'danger', role, className, children }) {
  const Icon = NOTICE_ICON[tone];
  return (
    <div role={role} className={cn('flex items-start gap-2.5 rounded-lg border p-4 text-caption font-text', NOTICE[tone], className)}>
      {icon ? <Icon className="mt-px size-4 shrink-0" /> : null}
      <div className="min-w-0 space-y-1.5">
        {title ? <p className="font-strong text-fg">{title}</p> : null}
        {children}
      </div>
    </div>
  );
}

/**
 * The centred card of flow and confirmation screens (033, 041, 042).
 *
 * @param {{ className?: string, children: import('react').ReactNode }} props
 */
export function FlowCard({ className, children }) {
  return (
    <div className={cn('animate-appear mx-auto w-full max-w-2xl space-y-6 rounded-lg border border-border bg-surface p-6 sm:p-8 lg:p-10', className)}>
      {children}
    </div>
  );
}

/**
 * Small confirmation and edit dialogs (rename 045, duplicate 046, delete 047, merge 049,
 * delete address 064). Stitch draws them as a
 * centred card; here they use the shop's dialog (a sheet on phones) with its yellow band.
 *
 * @param {{ open: boolean, onClose: () => void, title: string, children: import('react').ReactNode }} props
 */
export function AccountDialog({ open, onClose, title, children }) {
  const id = useId();
  return (
    <Dialog open={open} onClose={onClose} labelledBy={`${id}-title`}>
      <DialogHeader id={`${id}-title`} title={title} onClose={onClose} tone="primary" />
      <div className="space-y-5 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">{children}</div>
    </Dialog>
  );
}

/** The two-button row at the foot of a dialog or flow card. */
export function ActionPair({ children, className }) {
  return <div className={cn('grid grid-cols-1 gap-3 pt-1 xs:grid-cols-2', className)}>{children}</div>;
}

/**
 * A printable document: quotation (039), VAT invoice (052) or credit note (054). The
 * title is the page's H1, as in the designs.
 *
 * @param {{
 *   title: string,
 *   meta: import('react').ReactNode[],
 *   parties: { label: string, lines: import('react').ReactNode[] }[],
 *   headers: { label: string, align?: 'right' }[],
 *   rows: { key: string, cells: import('react').ReactNode[] }[],
 *   totals: { label: string, value: string, total?: boolean }[],
 *   footnote?: import('react').ReactNode,
 *   className?: string,
 * }} props
 */
export function DocumentSheet({ title, meta, parties, headers, rows, totals, footnote, className }) {
  return (
    <article className={cn('animate-appear space-y-8 rounded-lg border border-border bg-surface p-5 shadow-card sm:p-10', className)}>
      <div className="flex flex-wrap items-start justify-between gap-6 border-b border-border pb-6">
        <div className="space-y-2">
          <Logo className="h-9" />
          <p className="text-caption font-text text-muted">BB Electrical Wholesalers · Birmingham, UK</p>
        </div>
        <div className="space-y-1 text-caption font-text text-muted sm:text-right">
          <h1 className="text-h3 uppercase text-fg">{title}</h1>
          {meta.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 text-caption font-text sm:grid-cols-2">
        {parties.map((party, i) => (
          <div key={party.label} className={cn('space-y-1', i === 1 && 'sm:text-right')}>
            <p className="text-meta font-strong uppercase tracking-wider text-muted">{party.label}</p>
            {party.lines.map((line, j) => (
              <p key={j} className={j === 0 ? 'font-strong text-fg' : 'text-muted'}>
                {line}
              </p>
            ))}
          </div>
        ))}
      </div>

      <div className="relative overflow-x-auto">
        <table className="w-full border-collapse text-left text-caption font-text">
          <thead className="border-y border-border bg-panel text-meta font-strong uppercase text-muted">
            <tr>
              {headers.map((h) => (
                <th key={h.label} scope="col" className={cn('whitespace-nowrap px-3 py-2.5', h.align === 'right' && 'text-right')}>
                  {h.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row) => (
              <tr key={row.key}>
                {row.cells.map((cell, i) => (
                  <td
                    key={i}
                    className={cn(
                      'px-3 py-3',
                      headers[i]?.align === 'right' && 'text-right whitespace-nowrap',
                      i === row.cells.length - 1 && 'font-strong text-fg',
                    )}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-6 border-t border-border pt-6">
        {footnote ? <p className="max-w-md text-meta font-strong text-muted">{footnote}</p> : <span />}
        <dl className="w-full space-y-1.5 xs:w-64">
          {totals.map((t) => (
            <Row key={t.label} label={t.label} tone={t.total ? 'total' : 'muted'} divider={t.total}>
              {t.value}
            </Row>
          ))}
        </dl>
      </div>
    </article>
  );
}

/**
 * The small figure tiles above an invoice or credit note (052, 054).
 *
 * @param {{ items: { label: string, value: import('react').ReactNode }[] }} props
 */
export function FactTiles({ items }) {
  return (
    <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="animate-appear min-w-0 rounded-lg border border-border bg-surface p-4">
          <dt className="text-meta font-strong text-muted">{item.label}</dt>
          <dd className="mt-0.5 truncate text-h5 text-fg">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
