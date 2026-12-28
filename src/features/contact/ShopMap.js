'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { ChevronRightIcon } from '@/components/icons';
import { GOOGLE_MAPS_KEY } from '@/lib/config';
import { ADDRESS, MAP } from '@/lib/site';

import { MAP_COPY } from './content';

let mapsPromise;

/** Loads the Google Maps JavaScript API once; a failed load can be tried again. */
function loadGoogleMaps() {
  mapsPromise ??= new Promise((resolve, reject) => {
    const params = new URLSearchParams({
      key: GOOGLE_MAPS_KEY,
      v: 'weekly',
      loading: 'async',
      language: 'en-GB',
      region: 'GB',
      callback: 'bbewMapsReady',
    });
    window.bbewMapsReady = () => resolve(window.google.maps);
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?${params}`;
    script.async = true;
    script.onerror = () => {
      mapsPromise = undefined;
      script.remove();
      reject(new Error('Google Maps did not load'));
    };
    document.head.append(script);
  });
  return mapsPromise;
}

/** Puts `node` on the map at `position`, so it moves with the map. */
function pinToMap(maps, map, position, node) {
  const overlay = new maps.OverlayView();
  overlay.onAdd = () => {
    maps.OverlayView.preventMapHitsAndGesturesFrom(node);
    overlay.getPanes().floatPane.append(node);
  };
  overlay.draw = () => {
    const point = overlay.getProjection().fromLatLngToDivPixel(new maps.LatLng(position));
    node.style.left = `${point.x}px`;
    node.style.top = `${point.y}px`;
  };
  overlay.onRemove = () => node.remove();
  overlay.setMap(map);
  return overlay;
}

/**
 * The shop on Google Maps. With NEXT_PUBLIC_GOOGLE_MAPS_KEY it is a Maps JavaScript API
 * map with the design's marker: clicking the marker shows the address, and clicking the
 * address opens Google Maps in a new tab. Without a key, or when Google refuses it, it is
 * Google's plain embed, whose own pin can't be changed.
 */
export function ShopMap() {
  const [failed, setFailed] = useState(false);
  if (!GOOGLE_MAPS_KEY || failed) return <EmbedMap />;
  return <MarkerMap onFail={() => setFailed(true)} />;
}

function EmbedMap() {
  return (
    <iframe
      src={MAP.embedSrc}
      title={MAP_COPY.mapLabel}
      loading="lazy"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
      className="absolute inset-0 size-full border-0"
    />
  );
}

function MarkerMap({ onFail }) {
  const nodeRef = useRef(null);
  const mapRef = useRef(null);
  const buttonRef = useRef(null);
  const onFailRef = useRef(onFail);
  /** The element Google moves with the map; the marker renders into it. */
  const [pin, setPin] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let overlay;
    const fail = () => {
      if (!cancelled) onFailRef.current();
    };
    // Google calls this when it refuses the key.
    window.gm_authFailure = fail;
    loadGoogleMaps()
      .then((maps) => {
        if (cancelled || !nodeRef.current) return;
        const map = new maps.Map(nodeRef.current, {
          center: MAP.centre,
          zoom: MAP.zoom,
          // One finger scrolls the page and Ctrl + scroll zooms, as in Google's embed.
          gestureHandling: 'cooperative',
          clickableIcons: false,
          streetViewControl: false,
          fullscreenControl: false,
          mapTypeControl: false,
        });
        const node = document.createElement('div');
        node.className = 'absolute';
        overlay = pinToMap(maps, map, MAP.centre, node);
        map.addListener('click', () => setOpen(false));
        mapRef.current = map;
        setPin(node);
      })
      .catch(fail);
    return () => {
      cancelled = true;
      overlay?.setMap(null);
      mapRef.current = null;
      if (window.gm_authFailure === fail) delete window.gm_authFailure;
    };
  }, []);

  // Activity keeps the page mounted while hidden; come back with the address closed.
  useLayoutEffect(() => () => setOpen(false), []);

  function toggle() {
    // Bring the shop to the middle, where the address always fits.
    if (!open) mapRef.current?.panTo(MAP.centre);
    setOpen(!open);
  }

  function onKeyDown(event) {
    if (event.key !== 'Escape' || !open) return;
    setOpen(false);
    buttonRef.current?.focus();
  }

  return (
    <>
      <div ref={nodeRef} role="region" aria-label={MAP_COPY.mapLabel} className="absolute inset-0 size-full" />
      {pin &&
        createPortal(
          <div onKeyDown={onKeyDown} className="font-sans text-fg">
            <button
              ref={buttonRef}
              type="button"
              onClick={toggle}
              aria-expanded={open}
              aria-label={MAP_COPY.marker}
              className="absolute grid size-11 -translate-1/2 cursor-pointer place-items-center rounded-full"
            >
              <span className="relative size-5 rounded-full border-4 border-ink bg-primary shadow-card">
                <span className="absolute -inset-3.25 rounded-full border border-ink/55 motion-safe:animate-marker-pulse" />
              </span>
            </button>
            {open && (
              <a
                href={MAP.openHref}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 flex w-max -translate-x-1/2 items-center gap-2 rounded-md bg-panel-warm py-2.5 pr-2.5 pl-3.5 text-tag text-fg shadow-pop transition-colors duration-150 ease-brand hover:bg-surface"
              >
                <span>
                  <strong className="block font-strong">{ADDRESS.company}</strong>
                  {ADDRESS.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
                <ChevronRightIcon className="size-4 shrink-0" />
                <span className="sr-only">{MAP_COPY.opens}</span>
              </a>
            )}
          </div>,
          pin,
        )}
    </>
  );
}
