import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_PAGES_BASE || '/',
  server: {
    port: 5173,
    strictPort: true,
    fs: { deny: ['**/.private/**', '**/.env', '**/.env.*', '**/*.{crt,pem}', '**/.git/**'] },
    proxy: { '/v1': 'http://127.0.0.1:8010' },
  },
  build: { sourcemap: false },
});
