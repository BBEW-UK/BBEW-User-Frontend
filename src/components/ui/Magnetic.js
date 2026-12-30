'use client';

import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { useRef } from 'react';

import { cn } from '@/lib/cn';
import { useFinePointer } from '@/lib/hooks/useMediaQuery';
import { spring } from '@/lib/motion';

/**
 * Magnetic button, from the admin UI kit: the control leans toward the pointer while it
 * hovers nearby and springs back when it leaves. Mouse and trackpad only, and off with
 * reduced motion; elsewhere the child is unchanged. Wrap one button or link.
 *
 * @param {{ strength?: number, className?: string, children: import('react').ReactNode }} props
 *   strength: share of the pointer's offset to follow (0–1).
 */
export function Magnetic({ strength = 0.35, className, children }) {
  const finePointer = useFinePointer();
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const x = useSpring(useMotionValue(0), spring.soft);
  const y = useSpring(useMotionValue(0), spring.soft);
  const enabled = finePointer && !reduceMotion;

  function onPointerMove(event) {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    // The padded wrapper is the magnetic field: the pull starts before the edge.
    <div ref={ref} onPointerMove={onPointerMove} onPointerLeave={reset} className={cn('-m-3 inline-flex p-3', className)}>
      <motion.div style={{ x, y }} className="inline-flex">
        {children}
      </motion.div>
    </div>
  );
}
