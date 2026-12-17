import { Connect, defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function dataNoIndexHeaders(): Plugin {
  const applyHeader = (middlewares: Connect.Server) => {
    middlewares.use('/data', (_req, res, next) => {
      res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive, nosnippet, noimageindex');
      next();
    });
  };

  return {
    name: 'data-noindex-headers',
    configureServer(server) {
      applyHeader(server.middlewares);
    },
    configurePreviewServer(server) {
      applyHeader(server.middlewares);
    },
  };
}

export default defineConfig({
  plugins: [react(), dataNoIndexHeaders()],
  server: {
    port: 5174,
  },
});
