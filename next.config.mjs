/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The enquiry list's address as first asked for, spelt "enquery".
  async redirects() {
    return [{ source: '/customer-enquery/:path*', destination: '/customer-enquiry/:path*', permanent: false }];
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
      // No .svg loader: icons are generated components (scripts/generate-icons.mjs,
      // ADR 0004). An SVG-to-module loader let the dev server serve one icon's module
      // for another after icons were added or removed (a sun in place of a close X).
    },
  },
};

export default nextConfig;
