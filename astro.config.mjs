// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://agent-lean.com',
  fonts: [
    {
      name: 'Inter',
      cssVariable: '--font-inter',
      provider: fontProviders.fontsource(),
      weights: ['100 900'], // variable: one file for every weight,
      styles: ['normal'],
      subsets: ['latin'],
    },
    {
      name: 'Source Serif 4',
      cssVariable: '--font-source-serif',
      // Google (downloaded at build, self-hosted) because Fontsource can't pin opsz: 60 is the fine display cut.
      provider: fontProviders.google(),
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
      options: { experimental: { variableAxis: { opsz: ['60'] } } },
    },
  ],

  vite: {
    plugins: [tailwindcss()],
    // Keep scripts out of the HTML: the CSP in public/_headers blocks inline ones.
    build: { assetsInlineLimit: 0 },
  },
});