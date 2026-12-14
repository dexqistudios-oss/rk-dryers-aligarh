# R K Dryers — Website

Static Astro site for R K Dryers, Naurangabad, Aligarh. Built for Cloudflare Pages.

## Commands

```bash
npm install
npm run dev      # local dev server
npm run build    # static build → dist/
npm run preview  # serve dist/ locally
```

## Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `PUBLIC_SITE_URL=https://your-domain` (no trailing slash).
  Without it the build is treated as a preview: `noindex` meta, `Disallow: /` in robots.txt,
  no canonical URL, empty sitemap.

## Structure

- `src/config/business.ts` — all business details, phone, WhatsApp messages, map link
- `src/data/pricing.ts` — single source of garment pricing (EN/HI names, category, unit, order, availability)
- `src/config/nav.ts` — navigation, planned and live routes (sitemap reads `liveRoutes`)
- `src/i18n/` — English/Hindi string dictionaries (`enabledLangs` controls hreflang output)
- `src/components/` — homepage sections; `brand/` holds the RK monogram and logo
- `public/brand/` — editable SVG logos (horizontal light/dark, monogram light/dark)
- `src/scripts/main.ts` — the only client JS: smooth scroll (Lenis), reveals and parallax (Motion), menu
- `IMAGE_CREDITS.md` — photo sources and licence

Wordmark SVGs use live text (Cormorant Garamond / Manrope); convert text to outlines before sending to print.
