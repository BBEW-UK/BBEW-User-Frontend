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
