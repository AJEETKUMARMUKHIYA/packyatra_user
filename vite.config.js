// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-dom') || id.includes('react-router') || id.includes('/react/')) {
              return 'vendor-react';
            }
            if (id.includes('@mui/') || id.includes('@emotion/')) {
              return 'vendor-mui';
            }
            if (id.includes('@fortawesome') || id.includes('lucide-react') || id.includes('react-icons')) {
              return 'vendor-icons';
            }
            if (id.includes('jspdf') || id.includes('html2canvas') || id.includes('html2pdf') || id.includes('xlsx') || id.includes('@react-pdf')) {
              return 'vendor-docs';
            }
            if (id.includes('react-datepicker') || id.includes('date-fns') || id.includes('moment')) {
              return 'vendor-date';
            }
          }
          if (id.includes('/src/data/') || id.includes('programmaticSeoEngine')) {
            return 'seo-catalog';
          }
          return undefined;
        },
      },
    },
  },
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx'],
  },
});