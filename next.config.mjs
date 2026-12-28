/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  // cacheComponents: true,
  // partialPrefetching: true,
  experimental: {
    // Turbopack's on-disk dev cache (.next/dev/cache) sometimes serves one module's
    // output for another after .svg icons are added or removed: globals.css came back
    // as an SVGR icon component. Without it, each `next dev` starts from a clean
    // compile (docs/known-issues.md).
    turbopackFileSystemCacheForDev: false,
  },
  // The enquiry list's address as first asked for, spelt "enquery".
  // async redirects() {
  //   return [{ source: '/customer-enquery/:path*', destination: '/customer-enquiry/:path*', permanent: false }];
  // },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
      // Material Symbols (and any other imported .svg) become React components
      // (ADR 0004). `icon: true` sizes them at 1em, so text size sets icon size, and
      // currentColor makes them follow the text colour. The viewBox must be kept or
      // the icons stop scaling.
      '*.svg': {
        loaders: [
          {
            loader: '@svgr/webpack',
            options: {
              icon: true,
              svgProps: { fill: 'currentColor', 'aria-hidden': 'true', focusable: 'false' },
              svgoConfig: {
                plugins: [{ name: 'preset-default', params: { overrides: { removeViewBox: false } } }],
              },
            },
          },
        ],
        as: '*.js',
      },
    },
  },
};

export default nextConfig;
