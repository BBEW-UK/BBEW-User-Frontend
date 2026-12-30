import { notFound } from 'next/navigation';

import { BrandDetailView } from '@/features/content/BrandViews';
import { getShopCatalogue } from '@/lib/server/catalogue';
import { contentService } from '@/lib/services/content';

export async function generateStaticParams() {
  const brands = await contentService.listBrands();
  return brands.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const brand = await contentService.getBrand(slug);
  return { title: brand ? `${brand.name} range` : 'Brand' };
}

export default async function BrandDetailPage({ params }) {
  const { slug } = await params;
  const [brand, catalogue] = await Promise.all([contentService.getBrand(slug), getShopCatalogue()]);
  if (!brand) notFound();
  const products = (catalogue?.products ?? []).filter((p) => brand.productIds.includes(p.id));
  return <BrandDetailView brand={brand} products={products} />;
}
