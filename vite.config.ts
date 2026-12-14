import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from https://colstonstreit.github.io/site/ — a GitHub Pages *project*
// site, so assets live under /site/. Without this base, the build works locally
// via `vite preview` but every asset 404s in production.
export default defineConfig({
  plugins: [react()],
  base: '/site/',
});
