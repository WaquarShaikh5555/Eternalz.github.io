import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { defineConfig } from 'vite';

const root = import.meta.dirname;
const pages = [
  'index.html',
  'focus/index.html',
  'pdf-arena/index.html',
  'download/index.html',
  'install/index.html',
  'accessibility/index.html',
  'privacy/index.html',
  'terms/index.html',
  'faq/index.html',
];

export default defineConfig({
  base: '/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: Object.fromEntries(
        pages.map((page) => [page.replaceAll('/', '-'), resolve(root, page)]),
      ),
    },
  },
  plugins: [
    {
      name: 'copy-static-discovery-files',
      closeBundle() {
        for (const file of ['robots.txt', 'sitemap.xml', 'assets/shaikhs-logo-mark.png']) {
          const destination = resolve(root, 'dist', file);
          mkdirSync(dirname(destination), { recursive: true });
          copyFileSync(resolve(root, file), destination);
        }
      },
    },
  ],
});
