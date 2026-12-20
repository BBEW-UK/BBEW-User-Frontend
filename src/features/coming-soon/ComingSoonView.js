'use client';

import { motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';

import { CallFilledIcon, FacebookIcon, InstagramIcon, WhatsAppIcon } from '@/components/icons';
import { MaybeLink } from '@/components/ui/MaybeLink';
import { cn } from '@/lib/cn';
import { entrance } from '@/lib/motion';

import { BrandStrip } from './BrandStrip';
import { COPY, CONTACT, SOCIAL } from './content';
import { PanelDecorations, WarmPanelDecoration } from './Decorations';
import { LaunchUpdatesForm } from './LaunchUpdatesForm';

const SOCIAL_ICONS = { instagram: InstagramIcon, facebook: FacebookIcon};

/** Fade in while moving `y` pixels into place, starting after `delay` seconds. */
function rise(delay, y = 20) {
  return {
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { ...entrance.item, delay },
  };
}

/**
 * Coming soon page, built from docs/Coming_Soon_Draft_1.pdf (page 2, a 1440 × 810
 * frame). From xl the page is the draft's two panels side by side: yellow on the left
 * (logo, title, lead, trusted-by strip), warm on the right (contact, COMING SOON,
 * launch updates, social links). Below xl the panels stack in that order.
 *
 * Everything arrives in one short choreography (transform and opacity only); with
 * reduced motion, MotionConfig keeps the fades and drops the movement.
 *
 * @param {{ className?: string }} props  The page passes its font variables here.
 */
export function ComingSoonView({ className }) {
  const reduceMotion = useReducedMotion();

  return (
    // data-theme="light": the page keeps its light brand colours in both themes (the
    // owner's choice), so every token inside resolves to its light value.
    <main data-theme="light" className={cn('font-cs-text xl:grid xl:min-h-dvh xl:grid-cols-coming-soon', className)}>
      {/* Yellow panel */}
      <section
        aria-labelledby="coming-soon-title"
        className="relative isolate flex flex-col overflow-hidden bg-primary px-4 pt-4 pb-10 text-on-primary sm:px-8 xl:px-18 xl:pt-5.5 xl:pb-11.5"
      >
        <PanelDecorations />

        <motion.div className="xl:-ml-13" {...rise(0.05, -12)}>
          <Image
            src="/images/brand/bbew-old-logo.png"
            alt="BB Electrical Wholesalers"
            width={216}
            height={86}
            loading="eager"
            className="h-auto w-40 xl:w-54"
          />
        </motion.div>

        <h1 id="coming-soon-title" className="mt-10 font-cs-text text-cs-title font-bold xl:mt-19 xl:text-cs-title-split">
          {COPY.title.map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: entrance.item.ease, delay: 0.2 + i * 0.12 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p className="mt-2 max-w-193 text-cs-lead font-normal xl:-mt-1 xl:text-cs-lead-split" {...rise(0.55)}>
          {COPY.lead}
        </motion.p>

        <motion.div className="mt-12 xl:-mx-3 xl:mt-auto xl:max-w-197.5" {...rise(0.7)}>
          <p className="mb-3.5 text-center text-cs-lead font-normal xl:text-cs-lead-split">{COPY.trustedBy}</p>
          <BrandStrip />
        </motion.div>
      </section>

      {/* Warm panel */}
      <section
        aria-label="Coming soon"
        className="relative isolate flex flex-col items-center overflow-hidden bg-panel-warm px-4 pt-6 pb-12 text-center text-fg sm:px-8 xl:px-6 xl:pb-13"
      >
        <WarmPanelDecoration />

        <motion.div className="flex flex-wrap items-start justify-end gap-2.5 self-stretch" {...rise(0.15, -16)}>
          <MaybeLink
            href={CONTACT.phoneHref}
            className={cn(
              'glass-bright flex h-11 items-center gap-2.5 rounded-full border-line border-glass-bright-border pr-4 pl-2.5 text-cs-ui font-normal text-fg shadow-glass xl:w-60',
              CONTACT.phoneHref && 'transition-colors duration-150 ease-brand hover:bg-surface-hover',
            )}
          >
            <CallFilledIcon className="size-4" />
            {CONTACT.phoneLabel}
          </MaybeLink>
          <span aria-hidden="true" className="hidden h-13.5 w-px bg-fg sm:block" />
          <MaybeLink
            href={CONTACT.contactHref}
            className={cn(
              'flex h-11 items-center rounded-full bg-primary px-5 text-cs-ui font-normal text-on-primary',
              CONTACT.contactHref && 'transition-colors duration-150 ease-brand hover:bg-primary-hover',
            )}
          >
            {CONTACT.contactLabel}
          </MaybeLink>
        </motion.div>

        <div className="mt-16 flex w-full flex-col items-center xl:my-auto xl:pb-2.5">
          <motion.p className="text-cs-lead font-normal xl:text-cs-lead-split" {...rise(0.3)}>
            {COPY.notice.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </motion.p>

          <p className="mt-7 font-cs-display leading-none">
            <span className="sr-only">Coming soon</span>
            <span aria-hidden="true" className="block text-cs-display font-light tracking-cs-coming xl:text-cs-display-split">
              {[...COPY.coming].map((letter, i) => (
                <motion.span
                  key={`${letter}-${i}`}
                  className="inline-block"
                  initial={{ opacity: 0 }}
                  // A fluorescent tube striking on: two quick dips, then steady.
                  animate={{ opacity: reduceMotion ? 1 : [0, 1, 0.15, 1, 0.45, 1] }}
                  transition={{
                    duration: reduceMotion ? 0.4 : 0.9,
                    times: reduceMotion ? undefined : [0, 0.2, 0.3, 0.45, 0.6, 1],
                    delay: 0.5 + i * 0.09,
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
            <span aria-hidden="true" className="block scale-x-91 text-cs-display font-medium xl:text-cs-display-split">
              {[...COPY.soon].map((letter, i) => (
                <motion.span
                  key={`${letter}-${i}`}
                  className="inline-block"
                  initial={{ opacity: 0, y: '45%' }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 1.1 + i * 0.08 }}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          </p>

          <div className="mt-2 w-full">
            <LaunchUpdatesForm delay={1.45} />
          </div>
        </div>

        <ul aria-label="Follow us" className="mt-16 flex items-center gap-8 xl:mt-0">
          {SOCIAL.map((network, i) => {
            const Icon = SOCIAL_ICONS[network.id];
            return (
              <motion.li
                key={network.id}
                initial={{ opacity: 0, scale: 0.6, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ ...entrance.item, delay: 1.7 + i * entrance.stagger }}
              >
                <MaybeLink
                  href={network.href}
                  aria-label={network.href ? `${network.label} (opens in a new tab)` : undefined}
                  className={cn(
                    'block text-fg',
                    network.href && 'transition-transform duration-150 ease-brand hover:-translate-y-1',
                  )}
                >
                  <Icon className="size-12" />
                  {!network.href && <span className="sr-only">{network.label}</span>}
                </MaybeLink>
              </motion.li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
