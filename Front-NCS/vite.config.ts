import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// Backend (Django) origin for the dev proxy. Override with VITE_BACKEND_ORIGIN if needed.
// Use 127.0.0.1 (not "localhost") so the proxy always targets IPv4, where Django's
// dev server listens — "localhost" can resolve to IPv6 (::1) and the request would
// never reach the backend.
const BACKEND_ORIGIN = process.env.VITE_BACKEND_ORIGIN || 'http://127.0.0.1:8000'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    proxy: {
      // Forward API and uploaded-media requests to the Django backend during dev.
      '/api': { target: BACKEND_ORIGIN, changeOrigin: true },
      '/media': { target: BACKEND_ORIGIN, changeOrigin: true },
    },
  },
})
