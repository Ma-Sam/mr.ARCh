import { defineConfig } from 'astro/config';

const origin = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined);

export default defineConfig({
  output: 'static',
  site: origin && new URL(origin).origin,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
