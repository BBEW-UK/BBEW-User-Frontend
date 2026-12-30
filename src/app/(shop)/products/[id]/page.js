import { notFound } from 'next/navigation';

import { ProductView } from '@/features/product/ProductView';
import { getProduct, getProductIds, getShopCatalogue } from '@/lib/server/catalogue';

/** Placeholder when the catalogue has no products at build time (live mode for now). */
const NONE = '__none__';

export async function generateStaticParams() {
  const ids = await getProductIds();
  return ids.length > 0 ? ids.map((id) => ({ id })) : [{ id: NONE }];
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = id === NONE ? null : await getProduct(id);
  if (!product) return { title: 'Product not found' };
  return {
    title: `${product.name} | ${product.brand}`,
    description: product.line,
    alternates: { canonical: `/products/${product.id}` },
  };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = id === NONE ? null : await getProduct(id);
  if (!product) notFound();
  const catalogue = await getShopCatalogue();
  const related = product.related
    .map((relatedId) => catalogue?.products.find((p) => p.id === relatedId))
    .filter(Boolean);
  return <ProductView product={product} related={related} />;
}
