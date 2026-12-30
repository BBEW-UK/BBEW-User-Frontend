import { UiKitView } from '@/features/ui-kit/UiKitView';

// A working reference for the team, not a page for customers: kept out of search.
export const metadata = {
  title: 'UI kit',
  robots: { index: false, follow: false },
};

export default function UiKitPage() {
  return <UiKitView />;
}
