'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';

import { CallIcon, FacebookIcon, InstagramIcon, SendIcon } from '@/components/icons';
import { BrandMark } from '@/components/layout/BrandMark';
import { CurrentYear } from '@/components/layout/CurrentYear';
import { cn } from '@/lib/cn';
import { EMAIL, PHONE, SOCIAL_LINKS } from '@/lib/site';

import { FOOTER, HEADER, HERO, SIGN_UP } from './content';
import { PanelDecorations, WarmPanelDecoration } from './Decorations';
import { LaunchUpdatesForm } from './LaunchUpdatesForm';
import { BUTTON_STYLES, Eyebrow, PAGE_X, rise, SECTION_X } from './parts';
import { PrivacyDialog } from './PrivacyDialog';
import { Benefits, FinalCta, Process } from './Sections';
import { TrustStrip } from './TrustStrip';

/**
 * Coming soon page, built from docs/bbew-coming-soon.html: header, a hero split into the
 * yellow panel (title, actions, trust strip) and the warm sign-up panel, then the
 * benefits, the launch stages, a closing call to action and the footer. From md the
 * hero's panels sit side by side; below, they stack.
 *
 * The yellow panel keeps the brand's B marks and three thick swooshes behind it, and the
 * warm panel its large B mark (Decorations.js).
 *
 * Like the contact page it keeps its light brand colours in both themes.
 */
export function ComingSoonView() {
  const privacyRef = useRef(null);
  const openPrivacy = () => privacyRef.current?.open();

  return (
    <div data-theme="light" className="bg-panel-warm text-fg">
      <Header />

      <main id="main-content">
        <section aria-labelledby="hero-title" className="overflow-hidden md:grid md:grid-cols-coming-soon">
          {/* Yellow panel */}
          <div
            className={cn(
              'relative isolate flex flex-col justify-between overflow-hidden bg-primary pt-13.5 pb-6 text-on-primary md:pt-16 md:pb-9.5 lg:min-h-hero xl:pt-22',
              PAGE_X,
              'md:pr-8 lg:pr-20 xl:pr-26',
            )}
          >
            <PanelDecorations />

            <motion.div className="max-w-202.5" {...rise(0.1)}>
              <Eyebrow className="mb-5.5">{HERO.eyebrow}</Eyebrow>
              <h1 id="hero-title" className="mb-5 max-w-190 text-h1-home tracking-tight">
                {HERO.title}
              </h1>
              <p className="max-w-154 text-body">{HERO.lead}</p>
              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <a href="#launch-updates" className={cn(BUTTON_STYLES.ink, 'group h-13 sm:h-14')}>
                  {HERO.updates}
                  <SendIcon className="size-5 transition-transform duration-150 ease-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a href={PHONE.href} className={cn(BUTTON_STYLES.outline, 'h-13 sm:h-14')}>
                  {HERO.call}
                </a>
              </div>
            </motion.div>

            <motion.div className="mt-12 md:mt-15" {...rise(0.35)}>
              <TrustStrip />
            </motion.div>
          </div>

          {/* Warm sign-up panel */}
          <aside
            id="launch-updates"
            aria-labelledby="coming-title"
            className="relative isolate flex scroll-mt-20 flex-col justify-center overflow-hidden bg-panel-warm px-5.5 py-11 md:px-5.5 md:py-10 lg:px-10 lg:py-19 xl:px-15.5"
          >
            <WarmPanelDecoration />

            <motion.p className="mb-1.5 text-center text-xsmall font-medium" {...rise(0.2)}>
              {SIGN_UP.kicker}
            </motion.p>
            <motion.h2
              id="coming-title"
              className="mx-auto mb-5 max-w-90 text-center text-h1-catalogue leading-none tracking-tight uppercase"
              {...rise(0.25)}
            >
              {SIGN_UP.title.map((line) => (
                <span key={line} className="block not-first:mt-2">
                  {line}
                </span>
              ))}
            </motion.h2>
            <motion.p className="mx-auto mb-6 max-w-90 text-center text-small font-text" {...rise(0.3)}>
              {SIGN_UP.note}
            </motion.p>
            <motion.div className="w-full" {...rise(0.35)}>
              <LaunchUpdatesForm onOpenPrivacy={openPrivacy} />
            </motion.div>
            <motion.p className="mt-4 text-center text-micro font-text text-muted" {...rise(0.4)}>
              {SIGN_UP.help}{' '}
              <a href={PHONE.href} className="font-strong text-fg underline underline-offset-2">
                {SIGN_UP.helpCall}
              </a>
            </motion.p>
            <motion.div {...rise(0.45)}>
              <SocialLinks />
            </motion.div>
          </aside>
        </section>

        <Benefits />
        <Process />
        <FinalCta />
      </main>

      <Footer onOpenPrivacy={openPrivacy} />
      <PrivacyDialog ref={privacyRef} />
    </div>
  );
}

function Header() {
  return (
    <header
      className={cn(
        'sticky top-0 z-40 flex items-center justify-between gap-2.5 border-b border-border bg-panel-warm py-3 md:gap-5 md:py-3.5',
        PAGE_X,
      )}
    >
      <Link href="/" aria-label={HEADER.logoLabel} className="block shrink-0">
        <Image
          src="/images/logo/BBEW_logo_black.png"
          alt=""
          width={2170}
          height={725}
          preload
          className="h-12 w-auto md:h-16"
        />
      </Link>
      <nav aria-label="Main navigation" className="flex shrink-0 items-center gap-5.5">
        <a
          href={PHONE.href}
          className="hidden min-h-11 items-center gap-2 text-small font-strong whitespace-nowrap opacity-80 underline-offset-4 hover:underline hover:opacity-100 md:inline-flex"
        >
          <CallIcon className="size-4.5" />
          {HEADER.call}
        </a>
        <Link href="/contact" className={cn(BUTTON_STYLES.primary, 'px-4.5')}>
          {HEADER.contact}
        </Link>
      </nav>
    </header>
  );
}

const SOCIAL_ICONS = { instagram: InstagramIcon, facebook: FacebookIcon };

/**
 * Instagram and Facebook under the sign-up, in the design's .social-row style (round
 * outlined buttons that fill yellow on hover), 56px across where the design has 40.
 */
function SocialLinks() {
  const links = SOCIAL_LINKS.filter((network) => network.href && SOCIAL_ICONS[network.id]);
  return (
    <ul aria-label="Follow BBEW" className="mt-6 flex justify-center gap-5">
      {links.map((network) => {
        const Icon = SOCIAL_ICONS[network.id];
        return (
          <li key={network.id}>
            <a
              href={network.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${network.label} (opens in a new tab)`}
              className="grid size-14 place-items-center rounded-full border border-border-strong text-fg transition duration-150 ease-brand hover:-translate-y-0.5 hover:border-primary hover:bg-primary"
            >
              <Icon className="size-7" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** @param {{ onOpenPrivacy: () => void }} props */
function Footer({ onOpenPrivacy }) {
  const link = 'opacity-80 underline-offset-4 hover:underline hover:opacity-100';
  return (
    <footer className={cn('border-t border-on-ink/15 bg-ink pt-9 pb-7 text-on-ink', SECTION_X)}>
      <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
        <div className="flex items-center gap-3">
          <BrandMark className="size-9.5" />
          <span>
            <strong className="block text-h6">{FOOTER.name}</strong>
            <small className="mt-1 block text-micro tracking-widest opacity-65">{FOOTER.tagline}</small>
          </span>
        </div>
        <ul className="flex flex-wrap gap-x-5.5 gap-y-1 text-tag md:justify-end">
          <li>
            <a href={PHONE.href} className={cn('inline-block py-1', link)}>
              {PHONE.display}
            </a>
          </li>
          <li>
            <a href={EMAIL.href} className={cn('inline-block py-1', link)}>
              {EMAIL.display}
            </a>
          </li>
          <li>
            <Link href="/contact" className={cn('inline-block py-1', link)}>
              {FOOTER.contact}
            </Link>
          </li>
          <li>
            <button type="button" onClick={onOpenPrivacy} className={cn('py-1', link)}>
              {FOOTER.privacy}
            </button>
          </li>
        </ul>
      </div>
      <p className="mt-6 border-t border-on-ink/12 pt-4 text-micro opacity-55">
        © <CurrentYear /> {FOOTER.copyright}
      </p>
    </footer>
  );
}
