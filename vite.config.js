// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const inlineEntryCssPlugin = () => ({
  name: 'inline-entry-css',
  apply: 'build',
  enforce: 'post',
  transformIndexHtml: {
    order: 'post',
    handler(html, ctx) {
      if (!ctx.bundle) return html;
      let nextHtml = html;
      for (const [fileName, chunk] of Object.entries(ctx.bundle)) {
        if (
          chunk.type === 'asset' &&
          fileName.startsWith('assets/index-') &&
          fileName.endsWith('.css')
        ) {
          const css = String(chunk.source).replace(/@charset\s+"UTF-8";\s*/gi, '');
          const escaped = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const linkRegex = new RegExp(
            `<link\\s+[^>]*href=["']/?${escaped}["'][^>]*>\\s*`,
            'gi'
          );
          if (linkRegex.test(nextHtml)) {
            nextHtml = nextHtml.replace(linkRegex, `<style>${css}</style>\n    `);
            delete ctx.bundle[fileName];
          }
        }
      }
      return nextHtml;
    },
  },
});

export default defineConfig({
  plugins: [react(), inlineEntryCssPlugin()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx'],
  },
});