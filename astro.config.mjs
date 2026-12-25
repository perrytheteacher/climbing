import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://perrytheclimber.cz',
  base: '/',
  output: 'static',
  build: { inlineStylesheets: 'always' },
});
