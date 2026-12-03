// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Static output (no server runtime). build.format 'directory' emits /en/about/index.html, so /en/ and
// /en/about/ resolve on any static host. ('file' would turn /en/index.html into en.html, see contracts v2.1.)
export default defineConfig({
  output: 'static',
  build: {
    format: 'directory',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
