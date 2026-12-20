import { PHONE, SOCIAL_LINKS } from '@/lib/site';

/**
 * Copy for the coming soon page, exactly as the draft gives it
 * (docs/Coming_Soon_Draft_1.pdf, page 2). Contact details come from src/lib/site.js;
 * a null href renders without a link.
 */

export const COPY = {
  title: ['Birmingham’s own', 'electrical wholesalers'],
  lead: 'Supplying Birmingham’s trades and businesses with quality electrical products, competitive trade prices and dependable service.',
  trustedBy: 'Trusted by Over +200 companies',
  notice: ['We are under heavy re-construction', 'but our page will be'],
  coming: 'COMING',
  soon: 'SOON',
  updatesTitle: 'Get Launch Updates',
  updatesNote: 'Be the first to know when our online store goes live.',
  emailPlaceholder: 'yourname@example.com',
};

export const CONTACT = {
  phoneLabel: `Call us: ${PHONE.display}`,
  phoneHref: PHONE.href,
  contactLabel: 'Contact us',
  contactHref: '/contact',
};

export const SOCIAL = SOCIAL_LINKS;

/**
 * The trusted-by strip. One period of the draft's sequence (aico, Saxby, Milwaukee,
 * Saxby); repeated, its first five logos are exactly the draft's strip. Sizes are the
 * draft's at 1440px.
 */
export const BRANDS = [
  { id: 'aico', name: 'Aico', src: '/images/brands/aico.png', width: 83, height: 32 },
  { id: 'saxby', name: 'Saxby Lighting', src: '/images/brands/saxby-lighting.png', width: 116, height: 40 },
  { id: 'milwaukee', name: 'Milwaukee', src: '/images/brands/milwaukee.png', width: 231, height: 51 },
  { id: 'saxby-2', name: 'Saxby Lighting', src: '/images/brands/saxby-lighting.png', width: 116, height: 40 },
];
