// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://onlinedayscalculator.com',
  integrations: [
    sitemap({
      // Error pages should never appear in the sitemap.
      filter: (page) => !/\/(404|500)\/?$/.test(page),
      lastmod: new Date(),
      namespaces: {
        news: false,
        xhtml: false,
        image: false,
        video: false,
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
