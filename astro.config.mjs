import { defineConfig } from 'astro/config';

export default defineConfig({
  outDir: './docs',
  build: { assets: "assets" },
  devToolbar: { enabled: false },
});
