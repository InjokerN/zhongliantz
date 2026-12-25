import { defineConfig } from 'astro/config';

const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base,
  server: { host: '127.0.0.1' },
  devToolbar: { enabled: false },
});
