import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// GitHub Pages serves the app from https://nikiblasco.github.io/Luxarna-Academy-V1/
// The dev server stays at http://localhost:5173/
const REPO_BASE = '/Luxarna-Academy-V1/'

export default defineConfig(({ command }) => ({
  base: command === 'build' ? REPO_BASE : '/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'prompt',
      manifest: {
        name: 'Luxarna Academy',
        short_name: 'Academy',
        description: 'Training for Luxarna Hotel & Spa staff',
        theme_color: '#4A0E17',
        background_color: '#F7F5F4',
        display: 'standalone',
        // Relative, so they work under the GitHub Pages sub-folder
        start_url: '.',
        scope: '.',
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,woff2,json,png,ico}'],
      },
    }),
  ],
}))