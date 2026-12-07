import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Em desenvolvimento, as chamadas /api/* são encaminhadas ao backend Express.
export default defineConfig({
  base: process.env.GITHUB_ACTIONS === 'true' ? '/BarberFrizon/' : '/',
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
  build: {
    sourcemap: false,
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ['framer-motion'],
          gsap: ['gsap', 'gsap/ScrollTrigger', 'lenis'],
        },
      },
    },
  },
});
