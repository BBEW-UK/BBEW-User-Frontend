'use client';

import Link from 'next/link';
import { useState } from 'react';

import { CheckCircleIcon, CookieIcon } from '@/components/icons';
import { Breadcrumbs, PageContainer, PageHeader, SectionCard } from '@/components/shop/PageShell';
import { Badge } from '@/components/ui/Badge';
import { buttonClass } from '@/components/ui/button';

/** Screens 007–010: Delivery, Returns Policy, Terms, Privacy. */
export function PolicyView({ doc }) {
  const nav = [
    { href: '/delivery', label: 'Delivery info' },
    { href: '/returns-policy', label: 'Returns policy' },
    { href: '/terms', label: 'Terms & conditions' },
    { href: '/privacy', label: 'Privacy policy' },
    { href: '/cookies', label: 'Cookies' },
  ];

  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: doc.title }]} />
      <div className="grid gap-8 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <nav aria-label="Policies" className="sticky top-[calc(var(--header-h)+1.5rem)] rounded-2xl border border-border bg-surface p-2 shadow-card">
            <ul className="space-y-0.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex h-11 items-center rounded-xl px-3 text-body font-medium ${
                      item.href === `/${doc.slug}` ? 'bg-primary text-on-primary font-strong' : 'text-fg hover:bg-surface-hover'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <article className="max-w-prose space-y-6 lg:col-span-9">
          <header className="border-b border-border pb-6">
            <Badge>Updated {doc.updatedAt}</Badge>
            <h1 className="mt-3 text-h1-product text-fg">{doc.title}</h1>
            <p className="mt-3 text-body text-muted">{doc.intro}</p>
          </header>
          {doc.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="text-h3 font-sans text-fg">{sec.heading}</h2>
              <p className="mt-2 text-body text-muted">{sec.body}</p>
            </section>
          ))}
        </article>
      </div>
    </PageContainer>
  );
}

/** Screen 011: Cookie preferences. */
export function CookiePreferencesView() {
  const [analytics, setAnalytics] = useState(false);
  const [preferences, setPreferences] = useState(true);
  const [saved, setSaved] = useState(false);

  return (
    <PageContainer className="max-w-3xl">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Cookie preferences' }]} />
      <PageHeader
        title="Cookie Policy & Preferences"
        subtitle="Control optional cookies used on this device. Essential storage for VAT display, theme and basket remains active."
      />
      <SectionCard bodyClassName="divide-y divide-border p-0">
        {[
          { key: 'essential', title: 'Strictly necessary', desc: 'Theme, Incl./Excl. VAT preference, local basket and security cookies.', locked: true, checked: true },
          { key: 'prefs', title: 'Functional preferences', desc: 'Remember recent searches and comparison selections between visits.', checked: preferences, toggle: () => { setPreferences((v) => !v); setSaved(false); } },
          { key: 'analytics', title: 'Analytics & performance', desc: 'Optional anonymised usage statistics to improve catalogue search.', checked: analytics, toggle: () => { setAnalytics((v) => !v); setSaved(false); } },
        ].map((item) => (
          <div key={item.key} className="flex items-start justify-between gap-4 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <CookieIcon className="mt-0.5 size-5 shrink-0 text-primary-ink" />
              <div>
                <p className="text-h5 text-fg">{item.title}</p>
                <p className="mt-0.5 text-body text-muted">{item.desc}</p>
              </div>
            </div>
            {item.locked ? (
              <Badge tone="success">Always on</Badge>
            ) : (
              <button
                type="button"
                role="switch"
                aria-checked={item.checked}
                onClick={item.toggle}
                className={buttonClass({
                  variant: item.checked ? 'selected' : 'outline',
                  size: 'sm',
                })}
              >
                {item.checked ? 'Enabled' : 'Disabled'}
              </button>
            )}
          </div>
        ))}
      </SectionCard>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setPreferences(true);
              setAnalytics(true);
              setSaved(true);
            }}
            className={buttonClass({ variant: 'yellow', size: 'sm' })}
          >
            Accept all
          </button>
          <button
            type="button"
            onClick={() => {
              setPreferences(false);
              setAnalytics(false);
              setSaved(true);
            }}
            className={buttonClass({ variant: 'outline', size: 'sm' })}
          >
            Essential only
          </button>
          <button
            type="button"
            onClick={() => setSaved(true)}
            className={buttonClass({ variant: 'dark', size: 'sm' })}
          >
            Save preferences
          </button>
        </div>
        {saved ? (
          <p className="inline-flex items-center gap-1.5 text-body font-strong text-success">
            <CheckCircleIcon className="size-4" /> Preferences saved
          </p>
        ) : null}
      </div>
    </PageContainer>
  );
}
