import { defineConfig } from 'astro/config';

const githubPages = process.env.DEPLOY_TARGET === 'github-pages';
const origin = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined);

export default defineConfig({
  output: 'static',
  site: githubPages ? 'https://ma-sam.github.io' : origin && new URL(origin).origin,
  base: githubPages ? '/mr.ARCh/' : '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
