import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS ? '/gesturezen-3d/' : '/',
  server: { host: '0.0.0.0', port: 5173, allowedHosts: true, cors: true },
  preview: { host: '0.0.0.0', allowedHosts: true },
})
