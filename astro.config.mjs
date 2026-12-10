// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },
  // Fonts are downloaded at build time and served from our own site: no requests to third parties.
  fonts: [
    {
      // Dark theme. Variable font: one file covers every weight.
      provider: fontProviders.fontsource(),
      name: 'Exo 2',
      cssVariable: '--font-exo-2',
      weights: ['100 900'],
      styles: ['normal'],
      subsets: ['cyrillic', 'latin'],
      fallbacks: ['sans-serif']
    },
    {
      // Light theme.
      provider: fontProviders.fontsource(),
      name: 'PT Serif',
      cssVariable: '--font-pt-serif',
      weights: [400, 700],
      styles: ['normal'],
      subsets: ['cyrillic', 'latin'],
      fallbacks: ['serif']
    }
  ]
});
