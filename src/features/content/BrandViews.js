import Link from 'next/link';

import { ArrowForwardIcon, AwardIcon, SellIcon } from '@/components/icons';
import { Breadcrumbs, PageContainer, PageHeader, SectionCard } from '@/components/shop/PageShell';
import { ProductCollectionView } from '@/components/shop/ProductCollectionView';
import { Badge } from '@/components/ui/Badge';
import { buttonClass } from '@/components/ui/button';
import { AnimatedIcon, HoverCard, StaggerGroup, StaggerItem } from '@/components/ui/MotionPrimitives';

/** Screen 014: Brand directory. */
export function BrandDirectoryView({ brands }) {
  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Brands' }]} />
      <PageHeader
        title="Authorised UK Electrical Brands"
        subtitle="Explore our stocked brands covering cable, fixings, lighting, ventilation and fire safety."
      />

      <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {brands.map((brand) => (
          <StaggerItem key={brand.slug}>
            <HoverCard className="h-full">
              <Link
                href={`/brands/${brand.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-5 shadow-card transition-colors hover:bg-surface-hover"
              >
                <div className="flex items-center justify-between gap-2">
                  <AnimatedIcon className="size-12 rounded-xl bg-panel text-fg">
                    <AwardIcon className="size-6" />
                  </AnimatedIcon>
                  <Badge>{brand.productCount} {brand.productCount === 1 ? 'product' : 'products'}</Badge>
                </div>
                <h2 className="mt-4 font-sans text-h3 text-fg group-hover:underline">{brand.name}</h2>
                <p className="mt-1.5 flex-1 text-body text-muted">{brand.tagline}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {brand.categories.slice(0, 2).map((c) => (
                    <Badge key={c} tone="neutral">{c}</Badge>
                  ))}
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-caption font-strong text-fg">
                  View range <ArrowForwardIcon className="size-4 transition-transform duration-150 ease-brand group-hover:translate-x-1" />
                </span>
              </Link>
            </HoverCard>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </PageContainer>
  );
}

/** Screen 015: Brand detail. */
export function BrandDetailView({ brand, products }) {
  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Brands', href: '/brands' }, { label: brand.name }]} />
      <SectionCard className="mb-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <Badge tone="primary">{brand.origin}</Badge>
            <h1 className="mt-3 text-h1-catalogue text-fg">{brand.name}</h1>
            <p className="mt-2 max-w-prose text-body text-muted">{brand.description}</p>
          </div>
          <Link href={`/products?brand=${encodeURIComponent(brand.name)}`} className={buttonClass({ variant: 'dark' })}>
            Filter in catalogue
          </Link>
        </div>
      </SectionCard>
      <ProductCollectionView
        title={`${brand.name} products`}
        subtitle={`${products.length} stocked ${products.length === 1 ? 'item' : 'items'} in our preview range.`}
        products={products}
      />
    </PageContainer>
  );
}

/** Screen 016: Featured collection. */
export function CollectionView({ collection, products }) {
  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Collections' }, { label: collection.title }]} />
      <PageHeader
        badge={<Badge tone="primary">{collection.badge}</Badge>}
        title={collection.title}
        subtitle={collection.subtitle}
        actions={
          <Link href="/products" className={buttonClass({ variant: 'outline', size: 'sm' })}>
            View full catalogue
          </Link>
        }
      />
      <ProductCollectionView products={products} />
    </PageContainer>
  );
}

/** Screen 017: Offers collection. */
export function OffersView({ offers, clearance }) {
  return (
    <PageContainer>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Offers & clearance' }]} />
      <PageHeader
        badge={<Badge tone="danger"><SellIcon className="mr-1 inline size-3.5" />Current offers</Badge>}
        title="Current UK Promotional Offers"
        subtitle="Preview promotional lines and end-of-line clearance stock. Prices show explicit Excl. VAT and Incl. VAT labels."
      />
      <div className="space-y-12">
        <ProductCollectionView title="Trade offers" subtitle="Featured promotional bundles and multi-fix essentials." products={offers} />
        <ProductCollectionView title="Clearance stock" subtitle="End-of-line brassware and conduit fittings while stock lasts." products={clearance} />
      </div>
    </PageContainer>
  );
}
