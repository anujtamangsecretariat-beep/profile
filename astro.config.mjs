import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The previous deployment domain. Confirm this is still the intended public
// address before going live; it controls canonicals, Open Graph URLs and the sitemap.
export default defineConfig({
  site: 'https://netrabahadursinghtamang.com.np',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: {
    format: 'directory',
  },
  // Serve on the local network too (phone/tablet can preview via the PC's IP).
  server: {
    host: true,
  },
  preview: {
    host: true,
  },
});
