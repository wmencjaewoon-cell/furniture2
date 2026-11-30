import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const base = '/furniture2/';

export default defineConfig({
  plugins: [react()],
  define: {
    __BASE_PATH__: JSON.stringify(base),
  },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  base,
});