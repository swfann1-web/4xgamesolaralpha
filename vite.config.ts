import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR WebSocket is disabled in the cloud preview environment to prevent
      // "[vite] server connection lost. Polling for restart..." and unexpected page reloads.
      hmr: false,
      watch: null,
    },
  };
});
