'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';

import { cn } from '@/lib/cn';
import { entrance } from '@/lib/motion';

/**
 * The wave that runs along the strips, in the SVG's units and seconds: how far they bend
 * either side of their line, the distance between crests, and how long one crest takes to
 * travel a wavelength. All three strips share it, so they wave together as one band.
 */
const WAVE = { amplitude: 6, wavelength: 320, period: 5.6 };

/** Seconds the wave takes to build up once the strips have arrived. */
const WAVE_FADE_IN = 1.6;

/** Distance between the points each waving strip is redrawn through, in SVG units. */
const STEP = 4;

/**
 * Points along `path`, each with the unit normal there, so the wave can push the strip
 * sideways to its own direction.
 *
 * @param {SVGPathElement} path
 */
function samplePath(path) {
  const length = path.getTotalLength();
  const points = [];
  // Every STEP, and always the very end, so the strip keeps its full length.
  const stops = [];
  for (let s = 0; s < length; s += STEP) stops.push(s);
  stops.push(length);
  for (const s of stops) {
    const a = path.getPointAtLength(Math.max(0, s - 0.5));
    const b = path.getPointAtLength(Math.min(length, s + 0.5));
    const p = path.getPointAtLength(s);
    const n = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    points.push({ s, x: p.x, y: p.y, nx: -(b.y - a.y) / n, ny: (b.x - a.x) / n });
  }
  return points;
}

/**
 * The three thick swooshes from brandShapes.js as plain solid strips in the parent's
 * colour (--primary-deep). They slide in on arrival, then one gentle wave keeps travelling
 * along all three together. The wave is drawn in the browser, only while the strips are on screen;
 * the server renders the still swooshes, and with reduced motion they stay still.
 * Decorative only.
 *
 * @param {{ shape: { viewBox: string, strokeWidth: number, paths: string[] }, className?: string, delay?: number }} props
 */
export function Swooshes({ shape, className, delay = 0.35 }) {
  const svgRef = useRef(null);
  const strips = useRef([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const svg = svgRef.current;
    const paths = strips.current.slice(0, shape.paths.length);
    if (reduceMotion || !svg || paths.some((path) => !path)) return undefined;

    const samples = paths.map(samplePath);
    const startAfter = (delay + 0.9) * 1000; // once the slide-in has mostly landed
    let start = null;
    let frame = 0;
    let visible = false;

    function draw(now) {
      if (start === null) start = now + startAfter;
      const t = Math.max(0, now - start) / 1000;
      const build = Math.min(1, t / WAVE_FADE_IN);
      const { amplitude, wavelength, period } = WAVE;
      samples.forEach((points, i) => {
        let d = '';
        for (const p of points) {
          // Phase by x, not by distance along the strip, so the crests line up across all three.
          const offset = build * amplitude * Math.sin(2 * Math.PI * (p.x / wavelength - t / period));
          d += `${d ? 'L' : 'M'}${(p.x + p.nx * offset).toFixed(2)} ${(p.y + p.ny * offset).toFixed(2)}`;
        }
        paths[i].setAttribute('d', d);
      });
      frame = visible ? requestAnimationFrame(draw) : 0;
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(draw);
    });
    observer.observe(svg);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      paths.forEach((path, i) => path.setAttribute('d', shape.paths[i]));
    };
  }, [shape, delay, reduceMotion]);

  return (
    <svg ref={svgRef} aria-hidden="true" viewBox={shape.viewBox} className={cn('h-auto', className)} fill="none">
      {shape.paths.map((d, i) => (
        <motion.g
          key={d.slice(0, 16)}
          initial={{ opacity: 0, x: -320 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ ...entrance.shape, delay: delay + i * 0.14 }}
        >
          <path
            ref={(node) => {
              strips.current[i] = node;
            }}
            d={d}
            stroke="currentColor"
            strokeWidth={shape.strokeWidth}
          />
        </motion.g>
      ))}
    </svg>
  );
}
