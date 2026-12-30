import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages project site: https://alperella00.github.io/alpericoz/
export default defineConfig({
  site: 'https://alperella00.github.io',
  base: '/alpericoz/',
  integrations: [sitemap()],
});
