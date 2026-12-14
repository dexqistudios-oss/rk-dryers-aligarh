import type { APIRoute } from 'astro';
import { business } from '../config/business';

export const GET: APIRoute = () => {
  const body = business.siteUrl
    ? `User-agent: *\nAllow: /\n\nSitemap: ${business.siteUrl}/sitemap.xml\n`
    : `# Preview build: no production domain configured (PUBLIC_SITE_URL)\nUser-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
