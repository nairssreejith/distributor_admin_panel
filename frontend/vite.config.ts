import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { APP_CONFIG } from './src/utils/appConfig';

const htmlAppConfig = (): Plugin => ({
  name: 'html-app-config',
  transformIndexHtml: (html) =>
    html
      .replace(/__APP_NAME__/g, APP_CONFIG.appName)
      .replace(/__SHORT_NAME__/g, APP_CONFIG.shortName)
      .replace(/__APP_DESCRIPTION__/g, APP_CONFIG.description)
      .replace(/__THEME_COLOR__/g, APP_CONFIG.themeColor),
});

export default defineConfig({
  plugins: [
    react(),
    htmlAppConfig(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.png', 'icons/apple-touch-icon.png'],
      manifest: {
        id: '/',
        name: APP_CONFIG.appName,
        short_name: APP_CONFIG.shortName,
        description: APP_CONFIG.description,
        theme_color: APP_CONFIG.themeColor,
        background_color: APP_CONFIG.backgroundColor,
        display: 'standalone',
        orientation: 'any',
        start_url: '/admin/dashboard',
        scope: '/',
        lang: 'en',
        icons: [
          { src: '/icons/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icons/maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,ico,webmanifest}'],
        globIgnores: ['**/mock-shops/**'],
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/api/],
      },
      devOptions: { enabled: true, navigateFallback: 'index.html', type: 'module' },
    }),
  ],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: true,
    hmr: { clientPort: 443 },
  },
  preview: { host: '0.0.0.0', port: 3000 },
  build: {
    outDir: 'build',
    chunkSizeWarningLimit: 1000,
  },
});
