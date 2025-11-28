import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react() , tailwindcss()],
  server: {
    proxy: {
      // Proxy all /api calls to backend (adjust port if needed)
      '/api': {
        // Forward to your backend running on https://localhost:7188
        target: 'https://localhost:7188',
        changeOrigin: true,
        secure: false,
        // keep the `/api` prefix when forwarding to backend
        // (backend controllers use routes like `api/[controller]`)
        // no rewrite is applied so `/api/Rooms` -> `https://localhost:7188/api/Rooms`
      }
    }
  }
})
