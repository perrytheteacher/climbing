import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://perrytheteacher.github.io',
  base: '/climbing/',
  output: 'static',
  build: { inlineStylesheets: 'always' },
});
