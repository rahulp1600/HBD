import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    host: true,
    allowedHosts: true,
    watch: {
      ignored: [
        '**/photos/**',
        '**/bgms/**',
        '**/public/videos/**',
        '**/public/images/**',
        '**/public/audio/**',
      ],
    },
  },
  preview: {
    port: 5173,
    host: true,
    allowedHosts: true,
  },
});
