import {
  ContentPasteIcon,
  GridViewIcon,
  GroupIcon,
  HomeIcon,
  PersonIcon,
  StorefrontIcon,
  ViewColumnIcon,
  WorkIcon,
} from '@/components/icons';

/**
 * The shop's navigation in one place, so the header, the bottom bar and the Menu use the
 * same labels and icons (build spec 3.2 and 7.6).
 *
 * `dialog` items open a shop dialog; `href` items are links. `badge: 'compare'` shows the
 * compare count.
 */

/** Account tools: header icons from `lg` (labels from `xl`), Menu tiles below. */
export const ACCOUNT_TOOLS = [
  { key: 'trade', label: 'Trade account', icon: WorkIcon, dialog: 'trade' },
  { key: 'quick', label: 'Quick order', icon: ContentPasteIcon, dialog: 'quick' },
  { key: 'compare', label: 'Compare', icon: ViewColumnIcon, dialog: 'compare', badge: 'compare' },
  { key: 'signin', label: 'Sign in', icon: PersonIcon, dialog: 'signin' },
];

/** Site links, as Menu tiles. */
export const SITE_LINKS = [
  { key: 'home', label: 'Home', icon: HomeIcon, href: '/' },
  { key: 'products', label: 'All products', icon: GridViewIcon, href: '/products' },
  { key: 'family', label: 'Our family', icon: GroupIcon, href: '/#family' },
  { key: 'counter', label: 'Trade counter', icon: StorefrontIcon, href: '/#counter' },
];
