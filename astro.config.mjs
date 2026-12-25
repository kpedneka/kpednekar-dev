import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kpednekar.dev',
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
