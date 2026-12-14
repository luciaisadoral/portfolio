import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// The site's public address. Set SITE_URL when deploying (e.g. https://lucialemos.com),
// or write it here once the domain is final. It makes canonical, hreflang and Open Graph links absolute
// and turns on the sitemap.
const site = process.env.SITE_URL || undefined;

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: site
    ? [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } }, filter: (p) => !p.includes('/404') })]
    : [],
  // Keep videos and images as separate files (never inlined into the HTML).
  vite: { build: { assetsInlineLimit: 0 } },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
});
