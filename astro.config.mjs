// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://onlinedayscalculator.com',
  integrations: [
    sitemap({
      // Keep the sitemap to canonical, query-free HTML routes.
      filter: (page) => {
        const url = new URL(page);
        if (url.search) return false;
        if (/\/(404|500)\/?$/.test(url.pathname)) return false;
        if (/\.xml$/.test(url.pathname)) return false;
        return true;
      },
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
