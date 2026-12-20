import './globals.css';

import { Archivo, Fraunces } from 'next/font/google';

import { SITE_URL } from '@/lib/config';
import { themeScript } from '@/lib/theme/constants';

import { Providers } from './providers';

// Brand fonts from the client's style guide (ADR 0002). Both are variable fonts, so the
// guide's exact weights (Archivo 450–650, Fraunces 700) render without synthesis.
// Fraunces also loads its optical-size axis, which shapes the large display titles.
const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo', display: 'swap' });
const fraunces = Fraunces({ subsets: ['latin'], axes: ['opsz'], variable: '--font-fraunces', display: 'swap' });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'BBEW', template: '%s | BBEW' },
  description: 'Electrical wholesale supplies for UK electricians, contractors and homeowners.',
};

// theme-color is not set here: it depends on the visitor's saved theme, so the inline
// theme script creates and updates that meta tag (src/lib/theme/constants.js).
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: the inline script sets data-theme on <html> before React
    // hydrates, so the DOM intentionally differs from the server HTML here.
    <html lang="en-GB" className={`${archivo.variable} ${fraunces.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
