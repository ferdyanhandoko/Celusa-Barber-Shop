import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      input: {
        home: path.resolve(process.cwd(), 'index.html'),
        book: path.resolve(process.cwd(), 'book/index.html'),
      },
    },
  },
  server: {
    port: 5173,
    strictPort: false,
  },
});
