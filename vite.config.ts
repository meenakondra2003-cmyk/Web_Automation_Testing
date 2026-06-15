import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  server: {
    host: '127.0.0.1',
    port: 5173,
    proxy: {
      '/api': 'http://localhost:4000',
      '/reports': 'http://localhost:4000'
    }
  },
  plugins: [react()],
  build: {
    outDir: 'dist/client'
  }
});
