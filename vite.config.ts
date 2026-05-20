import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Aplikácia beží na GitHub Pages v podadresári /medfleet-dashboard/.
  base: "/medfleet-dashboard/",
  plugins: [react(), tailwindcss()],
})
