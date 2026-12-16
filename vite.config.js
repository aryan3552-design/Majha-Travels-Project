import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // browser jaisa mahaul
    setupFiles: './tests/setup.js',
    env: { VITE_API_URL: '' }, // tests hamesha sample data par chalte hain
  },
})
