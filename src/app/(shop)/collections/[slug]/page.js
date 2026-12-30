import { notFound } from 'next/navigation';

import { CollectionView } from '@/features/content/BrandViews';
import { getShopCatalogue } from '@/lib/server/catalogue';
import { contentService } from '@/lib/services/content';

export async function generateStaticParams() {
  const cols = await contentService.listCollections();
  return cols.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const col = await contentService.getCollection(slug);
  return { title: col ? col.title : 'Collection' };
}

export default async function CollectionPage({ params }) {
  const { slug } = await params;
  const [collection, catalogue] = await Promise.all([contentService.getCollection(slug), getShopCatalogue()]);
  if (!collection) notFound();
  const products = (catalogue?.products ?? []).filter((p) => collection.productIds.includes(p.id));
  return <CollectionView collection={collection} products={products} />;
}
