import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lfnovel.pages.dev',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
