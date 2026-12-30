import { BrandDirectoryView } from '@/features/content/BrandViews';
import { contentService } from '@/lib/services/content';

export const metadata = { title: 'Brands' };

export default async function BrandsPage() {
  const brands = await contentService.listBrands();
  return <BrandDirectoryView brands={brands} />;
}
