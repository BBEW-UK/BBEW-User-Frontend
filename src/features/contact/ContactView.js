'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';

import { ChevronRightIcon, LocationOnFilledIcon, PhoneRingingIcon } from '@/components/icons';
import { cn } from '@/lib/cn';
import { entrance } from '@/lib/motion';
import { MAP, PHONE } from '@/lib/site';

import { ContactDecorations } from './ContactDecorations';
import { COPY } from './content';
import { EnquiryForm } from './EnquiryForm';
import { MapPin } from './MapPin';

/** Fade in while moving `y` pixels into place, starting after `delay` seconds. */
function rise(delay, y = 20) {
  return {
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { ...entrance.item, delay },
  };
}

/**
 * Contact page, built from docs/Coming_Soon_Draft_1.pdf (page 3, a 1440 × 810 frame):
 * the yellow brand background with the logo and a HOME link, and one warm card holding
 * the map, the title, the enquiry form and the "Prefer to speak to us?" card.
 *
 * Like the coming soon page it keeps its light brand colours in both themes, and
 * arrives in one short choreography (transform and opacity only).
 *
 * @param {{ className?: string }} props  The page passes its font variables here.
 */
export function ContactView({ className }) {
  return (
    <main data-theme="light" className={cn('relative isolate min-h-dvh overflow-hidden bg-primary text-on-primary', className)}>
      <ContactDecorations />

      <header className="flex items-start justify-between px-4 pt-4 sm:px-8 xl:pointer-events-none xl:absolute xl:inset-x-0 xl:top-0 xl:z-10 xl:pt-0 xl:pr-15 xl:pl-5">
        <motion.div className="xl:pointer-events-auto xl:mt-5.5" {...rise(0.05, -12)}>
          <Link href="/" aria-label="BB Electrical Wholesalers, home" className="block">
            <Image
              src="/images/brand/bbew-old-logo.png"
              alt=""
              width={216}
              height={86}
              loading="eager"
              className="h-auto w-36 xl:w-54"
            />
          </Link>
        </motion.div>
        <motion.div className="xl:pointer-events-auto xl:mt-4.5" {...rise(0.1, -12)}>
          <Link
            href="/"
            className="block font-cs-text text-cs-lead underline-offset-4 hover:underline xl:text-cs-lead-split"
          >
            {COPY.home}
          </Link>
        </motion.div>
      </header>

      <div className="flex justify-center px-4 pt-6 pb-10 sm:px-8 xl:min-h-dvh xl:items-center xl:px-55 xl:py-6 xl:short:py-3 2xl:px-6">
        <motion.section
          aria-labelledby="contact-title"
          className="w-full max-w-250.5 rounded-4xl border-line border-on-primary bg-panel-warm p-3.5 pb-6 text-fg xl:short:pb-3.5"
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...entrance.shape, duration: 0.9, delay: 0.15 }}
        >
          {/* Map */}
          <motion.div
            className="relative h-48 overflow-hidden rounded-2xl bg-panel xl:h-35 xl:short:h-24"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ ...entrance.item, delay: 0.45 }}
          >
            {/* A still map, like the draft's: inert so it can't be panned away from the
                pin, which sits on its centre. Open in Maps opens the live map. */}
            <div role="img" aria-label="Map showing where BB Electrical Wholesalers is" className="absolute inset-0">
              <iframe
                title="Map"
                src={MAP.embedSrc}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                inert
                className="pointer-events-none size-full border-0"
              />
              <MapPin delay={0.9} />
            </div>
            <motion.a
              href={MAP.openHref}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-2 right-1.5 flex h-11 xl:top-4 items-center gap-1.5 rounded-full border border-border bg-surface pr-2.5 pl-3 text-small font-strong text-fg shadow-pop transition-colors duration-150 ease-brand hover:bg-surface-hover"
              {...rise(0.8, -10)}
            >
              <LocationOnFilledIcon className="size-5 text-danger" />
              {COPY.openInMaps}
              <ChevronRightIcon className="size-5" />
              <span className="sr-only">(opens in a new tab)</span>
            </motion.a>
          </motion.div>

          <div className="px-1 pt-4 sm:px-3 xl:pr-1 xl:short:pt-2.5">
            <motion.h1 id="contact-title" className="font-sans text-ct-title font-extrabold uppercase" {...rise(0.55)}>
              {COPY.title}
            </motion.h1>
            <motion.p className="mt-1 text-ct-lead font-text" {...rise(0.62)}>
              {COPY.lead}
            </motion.p>

            <EnquiryForm
              delay={0.7}
              aside={
                <motion.aside
                  aria-labelledby="contact-speak"
                  className="flex h-full flex-col items-center justify-center rounded-2xl border-line border-fg px-4 py-7 text-center xl:short:py-4"
                  initial={{ opacity: 0, x: 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ ...entrance.shape, delay: 0.85 }}
                >
                  <PhoneRingingIcon className="size-24 text-fg xl:short:size-18" />
                  <h2 id="contact-speak" className="mt-4 xl:short:mt-2 font-sans text-ct-callout font-bold">
                    {COPY.speakTitle}
                  </h2>
                  <motion.a
                    href={PHONE.href}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="mt-4 flex h-13 w-full items-center justify-center rounded-full bg-primary text-h4 text-on-primary uppercase transition-colors duration-150 ease-brand hover:bg-primary-hover"
                  >
                    {COPY.callTeam}
                  </motion.a>
                  <span aria-hidden="true" className="mt-5.5 h-px w-42 bg-fg" />
                  <a href={PHONE.href} className="mt-4 text-ct-callout font-bold tabular-nums hover:underline">
                    {PHONE.display}
                  </a>
                </motion.aside>
              }
            />
          </div>
        </motion.section>
      </div>
    </main>
  );
}
