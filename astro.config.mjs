import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://tokenmeter.besfort.ai',
  output: 'static',
  trailingSlash: 'ignore',
  // Emits /compare.html, which Workers Static Assets serves at /compare without a redirect.
  build: { format: 'file' },
  vite: {
    plugins: [tailwindcss()],
  },
});
