import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    port: 5212,
    strictPort: true,
    host: true,
    proxy: {
      '/api': {
        target: 'https://warehouse-test.up.railway.app',
        changeOrigin: true,
        secure: true,
      },
    },
  },
})
