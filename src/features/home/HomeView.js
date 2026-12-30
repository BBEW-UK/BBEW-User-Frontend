import { CategoryRail } from '@/components/layout/CategoryRail';
import { CatalogueUnavailable } from '@/components/shop/CatalogueUnavailable';

import { Essentials } from './Essentials';
import { CounterFeature, FamilyFeature } from './Features';
import { Hero } from './Hero';
import { HeroStage } from './HeroStage';
import { Showcase } from './Showcase';

/** The product the hero's hotspot card offers (build spec 4.1). */
const HERO_SPOT = 'three-core-flex';

/**
 * Home (build spec 4): the category rail (under the header from the start, as on the
 * other shop pages), hero, featured range, Trade essentials, our family and the trade
 * counter. The hero fades into the featured range while the page holds still (HeroStage).
 *
 * @param {{ catalogue: Awaited<ReturnType<typeof import('@/lib/server/catalogue').getShopCatalogue>> }} props
 */
export function HomeView({ catalogue }) {
  if (!catalogue) {
    return (
      <main id="main">
        <CategoryRail />
        <CatalogueUnavailable />
      </main>
    );
  }

  const byId = Object.fromEntries(catalogue.products.map((p) => [p.id, p]));
  const essentials = [
    ...catalogue.essentials.map((id) => byId[id]).filter(Boolean),
    ...catalogue.products.filter((p) => !catalogue.essentials.includes(p.id)),
  ];

  return (
    <main id="main">
      <CategoryRail />
      {catalogue.featured.length > 0 ? (
        <HeroStage hero={<Hero spot={byId[HERO_SPOT]} />} range={<Showcase products={catalogue.featured} />} />
      ) : (
        <div className="mx-auto mt-1 max-w-page px-page sm:mt-3">
          <Hero spot={byId[HERO_SPOT]} />
        </div>
      )}
      <Essentials categories={catalogue.categories} products={essentials} />
      <FamilyFeature />
      <CounterFeature />
    </main>
  );
}
