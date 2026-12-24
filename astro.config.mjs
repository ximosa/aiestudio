// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';

// Configura tu dominio final en SITE_URL o edita esta línea antes de desplegar.
const site = process.env.SITE_URL || 'https://manual-ia.example.com';
// Opcional para subrutas (ej. GitHub Pages: /nombre-del-repo)
const base = process.env.BASE_PATH || undefined;

export default defineConfig({
  output: 'static',
  adapter: node({
    mode: 'standalone',
  }),
  site,
  base,
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: true,
    },
  },
});