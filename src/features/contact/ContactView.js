'use client';

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import 'leaflet/dist/leaflet.css';
import {
  AddIcon,
  AsteriskIcon,
  CallFilledIcon,
  CallIcon,
  CheckIcon,
  ChevronRightIcon,
  HomeIcon,
  LocationOnIcon,
  RecenterIcon,
  RemoveIcon,
  SendIcon,
} from '@/components/icons';
import { BrandMark } from '@/components/layout/BrandMark';
import { CurrentYear } from '@/components/layout/CurrentYear';
import { cn } from '@/lib/cn';
import { entrance } from '@/lib/motion';
import { ADDRESS, EMAIL, MAP, PHONE } from '@/lib/site';

import { ContactDecorations } from './ContactDecorations';
import { CALL_CARD, FOOTER, HEADER, INTRO, MAP_COPY } from './content';
import { EnquiryForm } from './EnquiryForm';
import { useSplash } from './splash';

/** The design's page width: 1240px of content, 14 to 32px from the edges. */
const FRAME = 'mx-auto w-full max-w-318 px-3.5 sm:px-5 md:px-8';

/** Fade in while moving `y` pixels into place, starting after `delay` seconds. */
function rise(delay, y = 16) {
  return {
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { ...entrance.item, delay },
  };
}

/**
 * Contact page, built from docs/bbew-contact.html: the yellow brand background (with
 * the brand's B marks and three thick swooshes), a header with Home and a call button,
 * and one warm card holding the map strip, the title, the enquiry form and the dark
 * "Talk it through." card. From lg the form and the call card sit side by side.
 *
 * Like the coming soon page it keeps its light brand colours in both themes, and
 * arrives in one short choreography (transform and opacity only).
 */
export function ContactView() {
  return (
    // overflow-clip, not hidden: it trims the background shapes without breaking the
    // sticky header.
    <div
      data-theme="light"
      className="relative isolate flex min-h-dvh flex-col overflow-clip bg-primary text-on-primary"
    >
      <ContactDecorations />

      <Header />

      <main className={cn(FRAME, 'pb-4 md:pb-7')}>
        <motion.section
          aria-labelledby="contact-title"
          className="overflow-hidden rounded-3xl border border-on-primary/20 bg-panel-warm text-fg shadow-card md:rounded-4xl"
          initial={{ opacity: 0, y: 18, scale: 0.992 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...entrance.item, duration: 0.82, delay: 0.1 }}
        >
          <MapStrip />

          <div className="px-4 pt-5 pb-4.5 sm:px-5.5 sm:pt-6 md:px-10 md:pt-8 md:pb-7 xl:px-13 xl:pt-10.5">
            <motion.div
              className="mb-6 grid gap-3 md:mb-7 md:grid-cols-contact-intro md:items-end md:gap-8.5"
              {...rise(0.3)}
            >
              <div>
                <p className="mb-2.5 flex items-center gap-2 text-micro font-strong tracking-widest text-muted uppercase">
                  <span aria-hidden="true" className="size-2 rounded-full bg-success ring-4 ring-success/15" />
                  {INTRO.eyebrow}
                </p>
                <h1 id="contact-title" className="max-w-148 text-h1-product tracking-tight">
                  {INTRO.title} <SortedMark>{INTRO.titleMark}</SortedMark>
                </h1>
              </div>
              <div className="md:border-l md:border-border md:pb-0.5 md:pl-5.5">
                <p className="max-w-98 text-body text-muted">{INTRO.copy}</p>
                <p className="mt-2.5 flex items-center gap-2 text-tag font-strong text-muted">
                  <span
                    aria-hidden="true"
                    className="grid size-4.5 shrink-0 place-items-center rounded-full bg-primary text-on-primary"
                  >
                    <CheckIcon className="size-3.5" />
                  </span>
                  {INTRO.promise}
                </p>
              </div>
            </motion.div>

            <div className="grid lg:grid-cols-contact">
              <motion.div className="min-w-0 lg:pr-11.5" {...rise(0.4)}>
                <EnquiryForm />
              </motion.div>
              <motion.aside
                aria-labelledby="call-title"
                className="mt-6 border-t border-border pt-6 lg:mt-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7"
                {...rise(0.5)}
              >
                <CallCard />
              </motion.aside>
            </div>

            <div className="mt-5 flex flex-col items-start gap-2 border-t border-border pt-4 text-tag font-text text-muted md:mt-6.5 md:flex-row md:flex-wrap md:items-center md:justify-between">
              <span className="flex items-center gap-2">
                <LocationOnIcon className="size-4 shrink-0 text-fg" />
                {ADDRESS.inline}
              </span>
              <a href={EMAIL.href} className="font-strong text-fg underline-offset-2 hover:underline">
                {EMAIL.display}
              </a>
            </div>
          </div>
        </motion.section>
      </main>

      <footer
        className={cn(
          FRAME,
          'mt-auto flex flex-col gap-1 pb-5 text-tag md:min-h-14.5 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-3',
        )}
      >
        <span className="opacity-75">
          © <CurrentYear /> {FOOTER.company}
        </span>
        <span className="flex gap-4">
          <a href={EMAIL.href} className="inline-block py-1 font-strong underline-offset-2 hover:underline">
            {FOOTER.email}
          </a>
          <a href={PHONE.href} className="inline-block py-1 font-strong underline-offset-2 hover:underline">
            {FOOTER.call}
          </a>
        </span>
      </footer>
    </div>
  );
}

/** Cream bar like the home page header, on every scroll position, with dark buttons. */
function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-panel-warm text-fg">
      <div className={cn(FRAME, 'flex min-h-19 items-center justify-between gap-2 py-2 md:min-h-24')}>
        <motion.div {...rise(0.05, -12)}>
          <Link href="/" aria-label={HEADER.logoLabel} className="block shrink-0">
            <Image
              src="/images/brand/bbew-old-logo.png"
              alt=""
              width={2170}
              height={725}
              preload
              className="h-10 w-auto md:h-14"
            />
          </Link>
        </motion.div>

        <motion.nav aria-label="Main navigation" className="flex items-center gap-2 md:gap-3.5" {...rise(0.1, -12)}>
          <HomeLink />
          <CallLink />
        </motion.nav>
      </div>
    </header>
  );
}

/** The header's Home pill: dark on the light bar; yellow splashes in on hover. */
function HomeLink() {
  const splash = useSplash({ tone: 'dark' });
  return (
    <Link
      href="/"
      {...splash.handlers}
      className={cn(
        'inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-3 text-button font-strong tracking-wider uppercase md:px-4',
        splash.className,
      )}
    >
      {splash.layer}
      <HomeIcon className="size-6" />
      <span className="max-sm:sr-only">{HEADER.home}</span>
    </Link>
  );
}

/** The header's call button: dark on the light bar; yellow splashes in on hover. */
function CallLink() {
  const splash = useSplash({ tone: 'dark' });
  return (
    <a
      href={PHONE.href}
      {...splash.handlers}
      className={cn(
        'flex min-h-11 items-center gap-2 rounded-md bg-ink px-2.5 py-1.5 md:min-h-13.5 md:gap-2.5 md:rounded-lg md:px-4',
        splash.className,
      )}
    >
      {splash.layer}
      <PulseDot inked={splash.inked} />
      <span className="flex flex-col leading-tight">
        <small className="hidden text-micro opacity-60 sm:block">{HEADER.callKicker}</small>
        <strong className="text-micro font-strong whitespace-nowrap md:text-tag">
          {HEADER.call} <span className="max-sm:sr-only">{PHONE.display}</span>
        </strong>
      </span>
      <CallFilledIcon className="size-4" />
    </a>
  );
}

/** The call button's live dot: yellow on the dark button, ink once yellow fills it (`inked`). */
function PulseDot({ inked = false }) {
  return (
    <span aria-hidden="true" className="relative grid size-2 shrink-0 place-items-center">
      <motion.span
        className={cn('absolute size-4 rounded-full', inked ? 'bg-ink/30' : 'bg-primary/30')}
        animate={{ scale: [0.5, 1.3], opacity: [0.9, 0] }}
        transition={{ duration: 2.6, ease: 'easeOut', repeat: Infinity }}
      />
      <span className={cn('relative size-2 rounded-full', inked ? 'bg-ink' : 'bg-primary')} />
    </span>
  );
}

/** "sorted." with the yellow bar that draws in underneath it. */
function SortedMark({ children }) {
  return (
    <span className="relative isolate inline-block whitespace-nowrap">
      {children}
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-1 -z-10 h-2 origin-left rounded-full bg-primary"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ ...entrance.item, delay: 0.75 }}
      />
    </span>
  );
}

/** The address popup on the shop's marker, built as nodes so no HTML is parsed. */
function addressPopup() {
  const box = document.createElement('p');
  box.className = 'text-tag text-fg';
  const name = document.createElement('strong');
  name.className = 'block font-strong';
  name.textContent = ADDRESS.company;
  box.append(name);
  ADDRESS.lines.forEach((line) => {
    const row = document.createElement('span');
    row.className = 'block';
    row.textContent = line;
    box.append(row);
  });
  return box;
}

/** The design's marker: a yellow dot ringed in ink with a pulse, in a 44px tap area. */
const MARKER_HTML =
  '<span class="grid size-11 place-items-center">' +
  '<span class="relative size-5 rounded-full border-4 border-ink bg-primary shadow-card">' +
  '<span class="absolute -inset-3.25 rounded-full border border-ink/55 motion-safe:animate-marker-pulse"></span>' +
  '</span></span>';

/**
 * The map strip across the top of the card: the design's OpenStreetMap map (Leaflet),
 * which visitors can drag and zoom. The shop's marker sits on the map, so it moves with
 * it; clicking or tapping it (or Enter on it) opens the address. Once the map has been
 * moved or zoomed, Recentre brings it back to the shop.
 */
function MapStrip() {
  const nodeRef = useRef(null);
  const mapRef = useRef(null);
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    let cancelled = false;
    // Leaflet reads window when it loads, so it only loads in the browser.
    import('leaflet').then(({ default: L }) => {
      if (cancelled || !nodeRef.current) return;
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const map = L.map(nodeRef.current, {
        zoomControl: false,
        scrollWheelZoom: false,
        zoomAnimation: !calm,
        fadeAnimation: !calm,
        markerZoomAnimation: !calm,
      }).setView(MAP.centre, MAP.zoom);
      L.tileLayer(MAP.tiles, { maxZoom: 19, attribution: MAP.tilesAttribution }).addTo(map);
      L.marker(MAP.centre, {
        icon: L.divIcon({ className: '', html: MARKER_HTML, iconSize: [44, 44], iconAnchor: [22, 22] }),
        title: MAP_COPY.marker,
        alt: MAP_COPY.marker,
        riseOnHover: true,
      })
        .addTo(map)
        .bindPopup(addressPopup(), { offset: [0, -8], autoPanPadding: [16, 16] });
      map.on('dragstart', () => setMoved(true));
      map.on('zoomend', () => {
        if (map.getZoom() !== MAP.zoom) setMoved(true);
      });
      mapRef.current = map;
    });
    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  // Activity keeps the page mounted while hidden; come back to the shop.
  useLayoutEffect(
    () => () => {
      mapRef.current?.closePopup();
      setMoved(false);
    },
    [],
  );

  function recentre() {
    mapRef.current?.setView(MAP.centre, MAP.zoom);
    setMoved(false);
  }

  const control =
    'glass grid size-11 place-items-center border-border text-fg shadow-glass transition-colors duration-150 ease-brand hover:bg-surface';

  return (
    <div className="relative mx-2.5 mt-2.5 h-33 overflow-hidden rounded-t-2xl rounded-b-md border border-border bg-panel sm:h-37.5 md:mx-3.5 md:mt-3.5 md:h-43">
      <div
        ref={nodeRef}
        role="region"
        aria-label={MAP_COPY.mapLabel}
        className="bbew-map absolute inset-0 z-0 size-full"
      />

      <div className="absolute bottom-2.5 left-2.5 z-10 flex items-center gap-2 md:bottom-3.5 md:left-3.5">
        <div className="hidden overflow-hidden rounded-full border border-border sm:flex">
          <button
            type="button"
            onClick={() => mapRef.current?.zoomOut()}
            aria-label={MAP_COPY.zoomOut}
            className={cn(control, 'border-r')}
          >
            <RemoveIcon className="size-4.5" />
          </button>
          <button
            type="button"
            onClick={() => mapRef.current?.zoomIn()}
            aria-label={MAP_COPY.zoomIn}
            className={control}
          >
            <AddIcon className="size-4.5" />
          </button>
        </div>
        {moved && (
          <motion.button
            type="button"
            onClick={recentre}
            className="glass flex min-h-11 items-center gap-1.5 rounded-full border border-border px-3.5 text-tag font-strong shadow-glass transition-colors duration-150 ease-brand hover:bg-surface"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <RecenterIcon className="size-4" />
            <span className="max-sm:sr-only">{MAP_COPY.recentre}</span>
          </motion.button>
        )}
      </div>

      <div className="glass pointer-events-none absolute top-2.5 left-2.5 z-10 flex min-h-10 items-center gap-2 rounded-full border border-border py-1 pr-3.5 pl-1.5 shadow-glass md:top-3.5 md:left-3.5 md:min-h-11">
        <span
          aria-hidden="true"
          className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-on-primary"
        >
          <BrandMark className="h-3.5 w-4.5" />
        </span>
        <span className="flex flex-col leading-tight">
          <strong className="text-micro font-strong md:text-tag">{MAP_COPY.chipTitle}</strong>
          <small className="hidden text-micro font-medium opacity-65 sm:block">{MAP_COPY.chipPlace}</small>
        </span>
      </div>

      <a
        href={MAP.openHref}
        target="_blank"
        rel="noopener noreferrer"
        className="glass absolute right-2.5 bottom-6 z-10 flex min-h-11 items-center gap-1.5 rounded-full border border-border px-3.5 text-tag font-strong shadow-glass transition-colors duration-150 ease-brand hover:bg-surface md:top-3.5 md:right-3.5 md:bottom-auto"
      >
        <LocationOnIcon className="size-4" />
        {MAP_COPY.open}
        <ChevronRightIcon className="size-4" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  );
}

/** The most the card leans, in degrees, and how it settles. */
const TILT = { max: 10, spring: { stiffness: 220, damping: 22, mass: 0.6 } };

/**
 * 3D tilt that leans a card towards the mouse: the side under the cursor dips away, as if
 * the card turns to face it, and it settles flat when the mouse leaves. Mouse only, and
 * not with reduced motion.
 */
function useTilt() {
  const reduceMotion = useReducedMotion();
  // Where the mouse is across the card, -0.5 (left/top) to 0.5 (right/bottom).
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, TILT.spring);
  const y = useSpring(pointerY, TILT.spring);
  const rotateY = useTransform(x, (value) => value * TILT.max * 2);
  const rotateX = useTransform(y, (value) => -value * TILT.max * 2);

  /** @param {import('react').PointerEvent<HTMLElement>} event */
  function onPointerMove(event) {
    if (event.pointerType !== 'mouse' || reduceMotion) return;
    const box = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - box.left) / box.width - 0.5);
    pointerY.set((event.clientY - box.top) / box.height - 0.5);
  }

  function onPointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return { style: { rotateX, rotateY, transformPerspective: 900 }, onPointerMove, onPointerLeave };
}

/** "Talk it through.": the dark card beside the form; it tilts towards the mouse. */
function CallCard() {
  const tilt = useTilt();
  return (
    <motion.div
      className="relative flex h-full flex-col items-start overflow-hidden rounded-xl bg-ink p-5 text-on-ink shadow-card lg:px-5.5 lg:pt-6 lg:pb-4.5"
      style={tilt.style}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25, ease: entrance.item.ease }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-27.5 -right-30 size-60 rounded-full border border-primary/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-33 -right-35.5 size-71 rounded-full bg-primary/5"
      />

      <div className="relative mb-4 flex w-full items-center justify-between gap-1.5 lg:mb-6">
        <span className="text-micro font-strong tracking-widest uppercase opacity-70">{CALL_CARD.kicker}</span>
        <span className="flex shrink-0 items-center gap-1.5 text-micro whitespace-nowrap opacity-65">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-primary ring-3 ring-primary/15" />
          {CALL_CARD.live}
        </span>
      </div>

      <span
        aria-hidden="true"
        className="relative mb-4 grid size-12 place-items-center rounded-full bg-primary text-on-primary lg:size-14.5"
      >
        <CallFilledIcon className="size-6 lg:size-7" />
      </span>
      <h2 id="call-title" className="relative mb-2.5 font-sans text-h3">
        {CALL_CARD.title}
      </h2>
      <p className="relative mb-4 max-w-110 text-tag font-text opacity-70 lg:mb-5 lg:max-w-54">{CALL_CARD.text}</p>

      <a
        href={PHONE.href}
        className="group relative flex min-h-12.5 w-full max-w-88 items-center gap-2.5 rounded-md bg-primary px-3.5 text-button text-on-primary transition-colors duration-150 ease-brand hover:bg-primary-hover"
      >
        <CallIcon className="size-4.5" />
        {CALL_CARD.action}
        <SendIcon className="ml-auto size-4.5 transition-transform duration-150 ease-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
      <a
        href={PHONE.href}
        className="relative mt-4 text-h4 tabular-nums transition-colors duration-150 ease-brand hover:text-primary"
      >
        {PHONE.display}
      </a>
      <a
        href={EMAIL.href}
        className="relative mt-1.5 text-micro opacity-65 underline-offset-2 transition-colors duration-150 ease-brand hover:text-primary hover:underline"
      >
        {CALL_CARD.emailPrefix} {EMAIL.display}
      </a>

      <p className="relative mt-5 flex w-full items-center gap-2 border-t border-on-ink/15 pt-4.5 text-micro opacity-55 lg:mt-auto">
        <AsteriskIcon className="size-4 text-primary" />
        {CALL_CARD.foot}
      </p>
    </motion.div>
  );
}
