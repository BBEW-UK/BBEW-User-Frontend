import { ComingSoonView } from '@/features/coming-soon/ComingSoonView';

// `/` is the coming soon page until launch (docs/screens.md). It stays out of search
// results until indexing before launch is decided (docs/open-questions.md #3).
export const metadata = {
  title: { absolute: 'BBEW | Coming soon' },
  description:
    'BB Electrical Wholesalers is building a more useful online experience for Birmingham’s trade. Get launch updates or contact the team in Stirchley.',
  openGraph: {
    title: 'BBEW | Birmingham’s electrical counter, coming online',
    description: 'A more useful way to browse electrical, lighting, security and fire supplies. Get launch updates from BBEW.',
  },
  robots: { index: false, follow: false },
};

export default function Home() {
  return <ComingSoonView />;
}
