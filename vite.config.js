import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  assetsInclude: ['**/*.glb'],
  build: {
    outDir: 'assets/lanyard-build',
    emptyOutDir: true,
    rollupOptions: {
      input: 'src/lanyard/main.jsx',
      output: {
        entryFileNames: 'lanyard.js',
        chunkFileNames: '[name].js',
        assetFileNames: '[name][extname]'
      }
    }
  }
});
