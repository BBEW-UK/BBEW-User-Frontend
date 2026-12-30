'use client';

import { MotionConfig } from 'motion/react';

import { PressFeedback } from '@/components/ui/PressFeedback';
import { ThemeSync } from '@/lib/theme/theme';

/**
 * Client-side app providers. reducedMotion="user" honours the OS setting everywhere.
 * PressFeedback gives keyboard presses the same pressed look as pointer presses.
 * The customer session (AuthProvider) is added with the first screens that need it
 * (docs/architecture.md); shop toasts live in the shop layout (ShopProvider).
 */
export function Providers({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeSync />
      <PressFeedback />
      {children}
    </MotionConfig>
  );
}
