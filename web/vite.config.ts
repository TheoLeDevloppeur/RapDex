import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Rend le serveur visible sur le Wi-Fi local, pour tester depuis le téléphone
    host: true,
  },
})
