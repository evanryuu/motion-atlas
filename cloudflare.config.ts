import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'hip-motion',
    compatibilityDate: '2026-01-01',
    workersDev: false,
    previewUrls: false,
    domains: ['hip.evanryuu.me'],
    assets: { htmlHandling: 'auto-trailing-slash' }
  }
});
