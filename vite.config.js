const { defineConfig } = require('vite');
const react = require('@vitejs/plugin-react');
const path = require('path');

module.exports = defineConfig({
  plugins: [react()],
  root: path.join(__dirname, 'app/renderer'),
  base: './',
  build: {
    outDir: path.join(__dirname, 'app/renderer/dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: path.join(__dirname, 'app/renderer/index.html')
    }
  },
  server: {
    port: 5173,
    strictPort: true
  },
  resolve: {
    alias: {
      '@': path.join(__dirname, 'app/renderer'),
      '@components': path.join(__dirname, 'app/renderer/components'),
      '@pages': path.join(__dirname, 'app/renderer/pages'),
      '@context': path.join(__dirname, 'app/renderer/context')
    }
  }
});
