import { ComingSoonView } from '@/features/coming-soon/ComingSoonView';
import { comingSoonFonts } from '@/lib/draftFonts';

// `/` is the coming soon page until launch (docs/screens.md). It stays out of search
// results until indexing before launch is decided (docs/open-questions.md #3).
export const metadata = {
  title: { absolute: 'BB Electrical Wholesalers | Coming soon' },
  description:
    'Birmingham’s own electrical wholesalers. Our online store is coming soon: quality electrical products, competitive trade prices and dependable service.',
  robots: { index: false, follow: false },
};

export default function Home() {
  return <ComingSoonView className={comingSoonFonts} />;
}
