import Link from 'next/link';

import { ArrowForwardIcon, NewspaperIcon } from '@/components/icons';
import { Breadcrumbs, PageContainer, PageHeader } from '@/components/shop/PageShell';
import { Badge } from '@/components/ui/Badge';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { HoverCard, StaggerGroup, StaggerItem } from '@/components/ui/MotionPrimitives';
import { formatDate } from '@/lib/format';

/** Screen 012: Blogs and technical news listing. */
export function BlogListingView({ posts }) {
  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Blog & news' }]} />
      <PageHeader
        title="Blogs & Technical News"
        subtitle="Practical wiring guidance, outdoor lighting advice and counter tips from the BBEW team."
      />

      <StaggerGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <StaggerItem key={post.slug}>
            <HoverCard className="h-full">
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-card transition-colors hover:bg-surface-hover"
              >
                <div className="overflow-hidden">
                  <ImagePlaceholder
                    icon={NewspaperIcon}
                    label={post.title}
                    className="aspect-[16/10] w-full rounded-none transition-transform duration-260 ease-brand group-hover:scale-103"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone="primary">{post.category}</Badge>
                    <span className="text-caption text-muted">{formatDate(post.publishedAt)}</span>
                  </div>
                  <h2 className="mt-3 font-sans text-h3 text-fg group-hover:underline">{post.title}</h2>
                  <p className="mt-2 flex-1 text-body text-muted">{post.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-caption font-strong text-fg">
                    Read article ({post.readTime}) <ArrowForwardIcon className="size-4 transition-transform duration-150 ease-brand group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </HoverCard>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </PageContainer>
  );
}

/** Screen 013: Blog article detail. */
export function BlogArticleView({ post }) {
  return (
    <PageContainer className="max-w-prose">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Blog & news', href: '/blog' }, { label: post.title }]} />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Badge tone="primary">{post.category}</Badge>
        <span className="text-caption text-muted">{formatDate(post.publishedAt)} · {post.readTime}</span>
      </div>
      <h1 className="text-h1-product text-fg">{post.title}</h1>
      <p className="mt-3 text-body text-muted">By {post.author}</p>
      <ImagePlaceholder icon={NewspaperIcon} label={post.title} className="my-8 aspect-[16/9] w-full rounded-2xl" />
      <div className="space-y-5 text-body text-fg">
        {post.body.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
      <div className="mt-10 border-t border-border pt-6">
        <Link href="/blog" className="text-body font-strong text-fg underline underline-offset-4">
          ← Back to all articles
        </Link>
      </div>
    </PageContainer>
  );
}
