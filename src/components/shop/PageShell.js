import Link from 'next/link';

import { ChevronRightIcon, InfoIcon } from '@/components/icons';
import { cn } from '@/lib/cn';

/**
 * Accessible breadcrumb trail using design tokens.
 * @param {{ items: { label: string, href?: string }[], className?: string }} props
 */
export function Breadcrumbs({ items, className }) {
  return (
    <nav aria-label="Breadcrumb" className={cn('mb-5 text-caption font-medium text-muted', className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-1.5">
              {i > 0 ? <ChevronRightIcon className="size-3.5 text-muted/70" /> : null}
              {isLast || !item.href ? (
                <span aria-current={isLast ? 'page' : undefined} className={cn(isLast && 'text-fg font-strong')}>
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="inline-flex min-h-8 items-center hover:text-fg hover:underline underline-offset-4">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * Standard page heading row with Fraunces H1, optional subtitle, badge and actions.
 */
export function PageHeader({ title, subtitle, badge, actions, h1Class = 'text-h1-catalogue', className }) {
  return (
    <div className={cn('animate-appear mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between', className)}>
      <div className="min-w-0">
        {badge ? <div className="mb-3">{badge}</div> : null}
        <h1 className={cn(h1Class, 'text-fg')}>{title}</h1>
        {subtitle ? <p className="mt-2 max-w-prose text-body text-muted">{subtitle}</p> : null}
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

/**
 * Surface card container matching Stitch elevation, glass & 1px border rules.
 * `surface="glass"` for sticky/floating summary panels; `surface="glass-soft"` over yellow panels.
 */
export function SectionCard({ title, description, actions, surface = 'solid', className, bodyClassName, children }) {
  const surfaceClass =
    surface === 'glass'
      ? 'glass border-glass-border shadow-glass'
      : surface === 'glass-soft'
        ? 'glass-soft border-glass-border shadow-glass'
        : 'bg-surface border-border shadow-card';
  return (
    <section className={cn('animate-appear rounded-2xl border', surfaceClass, className)}>
      {(title || description || actions) ? (
        <div className="flex flex-col gap-3 border-b border-border/80 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="min-w-0">
            {title ? <h2 className="font-sans text-h4 text-fg">{title}</h2> : null}
            {description ? <p className="mt-0.5 text-body font-text text-muted">{description}</p> : null}
          </div>
          {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
        </div>
      ) : null}
      <div className={cn('p-5 sm:p-6', bodyClassName)}>{children}</div>
    </section>
  );
}

/**
 * Neutral empty state with icon, title, copy and optional action.
 */
export function EmptyState({ icon: Icon, title, description, action, className }) {
  return (
    <div className={cn('animate-appear flex flex-col items-center rounded-2xl border border-dashed border-border-strong bg-panel px-6 py-12 text-center', className)}>
      {Icon ? (
        <span className="mb-4 inline-grid size-14 place-items-center rounded-2xl bg-surface text-muted shadow-card">
          <Icon className="size-7" strokeWidth={1.5} />
        </span>
      ) : null}
      <h3 className="text-h3 text-fg">{title}</h3>
      {description ? <p className="mt-1.5 max-w-md text-body font-text text-muted">{description}</p> : null}
      {action ? <div className="mt-5 flex flex-wrap justify-center gap-2">{action}</div> : null}
    </div>
  );
}

/**
 * Subtle preview notice for mock-data screens.
 */
export function PreviewBanner({ text = 'Preview data — figures, statuses and documents are illustrative until the backend module launches.', className }) {
  return (
    <div className={cn('flex items-start gap-2.5 rounded-xl border border-border bg-panel px-4 py-3 text-caption font-text text-muted', className)}>
      <InfoIcon className="mt-0.5 size-4 shrink-0 text-primary-ink" />
      <p>{text}</p>
    </div>
  );
}

/** Consistent input classes (16px text to prevent iOS zoom, 44px min height). */
export const inputClass =
  'h-11 w-full rounded-md border border-border-strong bg-surface px-3.5 text-body text-fg placeholder:text-muted/80 focus:border-focus focus:outline-none focus:ring-2 focus:ring-focus/20 disabled:cursor-not-allowed disabled:bg-panel disabled:text-muted';

export const textareaClass =
  'w-full rounded-md border border-border-strong bg-surface px-3.5 py-2.5 text-body text-fg placeholder:text-muted/80 focus:border-focus focus:outline-none focus:ring-2 focus:ring-focus/20 disabled:cursor-not-allowed disabled:bg-panel disabled:text-muted';

export const selectClass =
  'h-11 w-full rounded-md border border-border-strong bg-surface px-3.5 text-body text-fg focus:border-focus focus:outline-none focus:ring-2 focus:ring-focus/20';

/**
 * Labelled form field wrapper.
 */
export function Field({ id, label, hint, error, required = false, className, children }) {
  return (
    <div className={cn('space-y-1.5', className)}>
      {label ? (
        <label htmlFor={id} className="block text-label text-fg">
          {label}
          {required ? <span className="ml-1 text-danger" aria-hidden="true">*</span> : null}
        </label>
      ) : null}
      {children}
      {error ? (
        <p role="alert" className="text-caption font-medium text-danger">{error}</p>
      ) : hint ? (
        <p className="text-caption font-text text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

/**
 * Standard horizontal container for non-portal storefront pages.
 */
export function PageContainer({ wide = false, className, children }) {
  return (
    <main id="main" className={cn('mx-auto w-full px-page py-6 sm:py-10', wide ? 'max-w-wide' : 'max-w-page', className)}>
      {children}
    </main>
  );
}
