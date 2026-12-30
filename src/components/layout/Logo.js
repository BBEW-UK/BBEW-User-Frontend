import Image from 'next/image';
import Link from 'next/link';

import { cn } from '@/lib/cn';

/**
 * The BB Electrical Wholesalers logo, linking home. The artwork is black; `tone="light"`
 * shows it white (footer), and the dark theme does the same in the header.
 *
 * @param {{ tone?: 'dark' | 'light', className?: string, priority?: boolean }} props
 */
export function Logo({ tone = 'dark', className, priority = false }) {
  return (
    <Link href="/" className={cn('inline-flex shrink-0 items-center rounded-md', className)}>
      <Image
        src="/images/brand/bbew-logo.png"
        width={192}
        height={76}
        alt="BB Electrical Wholesalers, home"
        priority={priority}
        className={cn('h-full w-auto', tone === 'light' ? 'invert' : 'dark:invert')}
      />
    </Link>
  );
}
