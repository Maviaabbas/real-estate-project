import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000', // Yahan check karein ke aapka backend isi port par chal raha hai
        secure: false,
      },
    },
  },
  plugins: [react()],
})