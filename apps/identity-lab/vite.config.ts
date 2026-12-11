import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { outDir: 'dist/lime' },
  resolve: {
    alias: [
      {
        find: '@nxds/core/preferences',
        replacement: fileURLToPath(
          new URL('../../packages/core/src/preferences.ts', import.meta.url)
        ),
      },
      {
        find: /^@nxds\/core$/,
        replacement: fileURLToPath(
          new URL('../../packages/core/src/index.ts', import.meta.url)
        ),
      },
      {
        find: /^@\//,
        replacement: fileURLToPath(
          new URL('../../packages/react/src/', import.meta.url)
        ),
      },
    ],
    dedupe: ['react', 'react-dom'],
  },
});
