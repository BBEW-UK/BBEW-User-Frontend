'use client';

import { MotionConfig } from 'motion/react';

import { ThemeSync } from '@/lib/theme/theme';

/**
 * Client-side app providers. reducedMotion="user" honours the OS setting everywhere.
 * The customer session (AuthProvider) and toasts are added with the first screens that
 * need them (docs/architecture.md).
 */
export function Providers({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeSync />
      {children}
    </MotionConfig>
  );
}
