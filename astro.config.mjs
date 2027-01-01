import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://stanleysdigilab.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
