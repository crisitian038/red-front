import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {

      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      },

      '/auth': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },

      // 👇 AGREGA ESTOS
      '/ingles-inscripciones': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },

      '/bachillerato-286-inscripciones': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },

      '/carreras-ejecutivas-inscripciones': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      }

    }
  }
})