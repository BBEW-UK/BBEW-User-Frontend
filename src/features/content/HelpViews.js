import Link from 'next/link';

import { ArrowForwardIcon, BookOpenIcon, HelpIcon } from '@/components/icons';
import { Breadcrumbs, PageContainer, PageHeader, SectionCard } from '@/components/shop/PageShell';
import { Badge } from '@/components/ui/Badge';
import { buttonClass } from '@/components/ui/button';
import { Disclosure } from '@/components/ui/Disclosure';
import { AnimatedIcon, HoverCard, StaggerGroup, StaggerItem } from '@/components/ui/MotionPrimitives';
import { formatDate } from '@/lib/format';

/** Screen 004: Help centre. */
export function HelpCentreView({ categories, articles }) {
  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Help centre' }]} />
      <PageHeader
        title="Help Centre"
        subtitle="Guidance on ordering, VAT display, UK delivery, returns and trade accounts."
        actions={
          <div className="flex gap-2">
            <Link href="/help/faq" className={buttonClass({ variant: 'outline', size: 'sm' })}>View all FAQs</Link>
            <Link href="/contact" className={buttonClass({ variant: 'dark', size: 'sm' })}>Contact support</Link>
          </div>
        }
      />

      <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat) => (
          <StaggerItem key={cat.slug}>
            <HoverCard className="h-full">
              <SectionCard className="h-full">
                <AnimatedIcon className="size-10 rounded-xl bg-primary-soft text-primary-ink">
                  <HelpIcon className="size-5" />
                </AnimatedIcon>
                <h2 className="mt-3 font-sans text-h4 text-fg">{cat.title}</h2>
                <p className="mt-1 text-body text-muted">{cat.description}</p>
                <p className="mt-3 text-meta font-strong text-muted">{cat.articleCount} articles</p>
              </SectionCard>
            </HoverCard>
          </StaggerItem>
        ))}
      </StaggerGroup>

      <section className="mt-10 space-y-4">
        <h2 className="text-h2 text-fg">Popular articles</h2>
        <StaggerGroup className="grid gap-4 md:grid-cols-2">
          {articles.map((article) => (
            <StaggerItem key={article.slug}>
              <HoverCard className="h-full">
                <Link
                  href={`/help/${article.slug}`}
                  className="group block h-full rounded-2xl border border-border bg-surface p-5 shadow-card transition-colors hover:bg-surface-hover"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge>{article.readTime}</Badge>
                    <span className="text-caption text-muted">Updated {formatDate(article.updatedAt)}</span>
                  </div>
                  <h3 className="mt-3 text-h3 text-fg group-hover:underline">{article.title}</h3>
                  <p className="mt-1.5 text-body text-muted">{article.summary}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-caption font-strong text-fg">
                    Read guide <ArrowForwardIcon className="size-4 transition-transform duration-150 ease-brand group-hover:translate-x-1" />
                  </span>
                </Link>
              </HoverCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
    </PageContainer>
  );
}

/** Screen 005: FAQ listing. */
export function FaqView({ faqs }) {
  return (
    <PageContainer className="max-w-4xl">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Help centre', href: '/help' }, { label: 'FAQs' }]} />
      <PageHeader
        title="Frequently Asked Questions"
        subtitle="Quick answers covering accounts, pricing, VAT, deliveries and returns."
      />
      <SectionCard bodyClassName="divide-y divide-border p-0 px-5 sm:px-6">
        {faqs.map((faq) => (
          <Disclosure key={faq.id} title={faq.question} className="py-1">
            <p className="text-body text-muted">{faq.answer}</p>
          </Disclosure>
        ))}
      </SectionCard>
      <div className="mt-8 rounded-2xl bg-panel p-6 text-center">
        <p className="text-h4 text-fg">Still need help?</p>
        <p className="mt-1 text-body text-muted">Our Birmingham counter team is happy to answer technical or order enquiries.</p>
        <Link href="/contact" className={buttonClass({ variant: 'yellow', size: 'sm', className: 'mt-4' })}>
          Ask the counter team
        </Link>
      </div>
    </PageContainer>
  );
}

/** Screen 006: Help article detail. */
export function HelpArticleView({ article, related }) {
  return (
    <PageContainer className="max-w-prose">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Help centre', href: '/help' }, { label: article.title }]} />
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Badge tone="primary"><BookOpenIcon className="mr-1 inline size-3.5" />{article.readTime}</Badge>
        <span className="text-caption text-muted">Updated {formatDate(article.updatedAt)}</span>
      </div>
      <h1 className="text-h1-product text-fg">{article.title}</h1>
      <p className="mt-3 text-body text-muted">{article.summary}</p>

      <div className="mt-8 space-y-6 border-t border-border pt-8">
        {article.sections.map((sec) => (
          <section key={sec.heading}>
            <h2 className="text-h2 text-fg">{sec.heading}</h2>
            <p className="mt-3 text-body text-muted">{sec.body}</p>
          </section>
        ))}
      </div>

      {related.length > 0 ? (
        <div className="mt-12 border-t border-border pt-8">
          <h2 className="font-sans text-h4 text-fg">Related help guides</h2>
          <ul className="mt-3 space-y-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/help/${r.slug}`} className="text-body font-strong text-fg underline underline-offset-4 hover:text-primary-ink">
                  {r.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </PageContainer>
  );
}
