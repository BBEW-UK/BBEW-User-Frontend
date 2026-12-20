import { Carlito, Teko } from 'next/font/google';

/*
 * Typefaces of the owner's draft (docs/Coming_Soon_Draft_1.pdf), for the pages built
 * from it (docs/design-system.md#departures-from-the-designs). Loaded only by those
 * pages, not the root layout. Their CSS variables feed the font-cs-text and
 * font-cs-display utilities (globals.css).
 *
 * Carlito: metric-compatible with Calibri, the draft's text face (400 and 700 only).
 * Teko (variable): the closest open match to Agency FB, the draft's COMING SOON face.
 */
const carlito = Carlito({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-carlito', display: 'swap' });
const teko = Teko({ subsets: ['latin'], variable: '--font-teko', display: 'swap' });

/** Coming soon page: both faces. */
export const comingSoonFonts = `${carlito.variable} ${teko.variable}`;

/** Contact page: Carlito only (its HOME link). */
export const contactFonts = carlito.variable;
