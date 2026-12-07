import type { APIRoute } from "astro";

/**
 * Serves `/sitemap.xml` as a valid sitemap index pointing to `@astrojs/sitemap`'s
 * generated `sitemap-0.xml`, so both `/sitemap.xml` and `/sitemap-index.xml` work.
 */
export const GET: APIRoute = ({ site }) => {
  const baseUrl = site?.href ?? "https://onlinedayscalculator.com/";
  const sitemap0Url = new URL("sitemap-0.xml", baseUrl).href;
  const lastmod = new Date().toISOString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${sitemap0Url}</loc>
    <lastmod>${lastmod}</lastmod>
  </sitemap>
</sitemapindex>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
