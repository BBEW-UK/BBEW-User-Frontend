'use client';

import { motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';

import { entrance } from '@/lib/motion';

/**
 * The draft's map marker (page 3): a yellow pin holding the BB mark, with a white label
 * "BB Electrical / Wholesalers" beside it. Its tip sits on the centre of the map, which
 * is where the embed is centred on the shop. Decorative: the map wrapper names the
 * place for screen readers.
 *
 * Arrives by dropping onto the map with a small bounce, then a soft ring pulses from
 * its tip. With reduced motion it simply fades in and the ring stays hidden.
 *
 * @param {{ delay: number }} props
 */
export function MapPin({ delay }) {
  const reduceMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
      {!reduceMotion && (
        <motion.span
          className="absolute -bottom-1.5 left-1/2 -ml-3 h-3 w-6 rounded-full bg-primary-deep"
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: [0, 0.7, 0], scale: [0.4, 1, 2.2] }}
          transition={{ duration: 1.8, ease: 'easeOut', delay: delay + 0.6, repeat: Infinity, repeatDelay: 0.6 }}
        />
      )}

      <motion.div
        className="relative"
        initial={{ opacity: 0, y: -36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 420, damping: 15, delay, opacity: { duration: 0.2, delay } }}
      >
        {/* Label: behind the pin, starting under its right half. On phones it sits to
            the left instead, so it stays clear of the "Open in Maps" chip. */}
        <motion.span
          className="glass absolute top-1 right-5 flex h-9.5 w-max origin-right flex-col justify-center rounded-lg pr-6 pl-3 text-xsmall leading-tight font-strong text-fg shadow-glass sm:right-auto sm:left-5 sm:origin-left sm:pr-3 sm:pl-6"
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ ...entrance.item, delay: delay + 0.35 }}
        >
          <span>BB Electrical</span>
          <span>Wholesalers</span>
        </motion.span>

        <svg viewBox="0 0 44 56" className="relative block h-14 w-11">
          <path d="M22 0C9.85 0 0 9.7 0 21.7 0 37.6 22 56 22 56s22-18.4 22-34.3C44 9.7 34.15 0 22 0Z" fill="var(--primary)" />
        </svg>
        <Image
          src="/images/brand/bbew-mark.png"
          alt=""
          width={52}
          height={45}
          className="absolute top-3.5 left-1/2 h-auto w-6.5 -translate-x-1/2"
        />
      </motion.div>
    </div>
  );
}
