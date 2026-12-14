import { defineConfig } from 'astro/config';

const site = process.env.PUBLIC_SITE_URL || undefined;

export default defineConfig({
  site,
  output: 'static',
  outDir: './dist',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  image: { responsiveStyles: false },
  server: { host: true, port: 3000, allowedHosts: true },
  vite: { server: { allowedHosts: true } },
  devToolbar: { enabled: false },
});
