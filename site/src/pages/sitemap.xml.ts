import type { APIRoute } from 'astro';
import { business } from '../config/business';
import { liveRoutes } from '../config/nav';
import { enabledLangs, htmlLang, localePath } from '../i18n';

export const GET: APIRoute = () => {
  const site = business.siteUrl;
  const alts = (r: string) =>
    [...enabledLangs.map((l) => `    <xhtml:link rel="alternate" hreflang="${htmlLang[l]}" href="${site}${localePath(l, r)}"/>`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${site}${r}"/>`].join('\n');
  const urls = site
    ? liveRoutes.flatMap((r) => enabledLangs.map((l) => `  <url>\n    <loc>${site}${localePath(l, r)}</loc>\n${alts(r)}\n  </url>`)).join('\n')
    : '';
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
