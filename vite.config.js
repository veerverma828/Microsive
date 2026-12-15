import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from https://veerverma828.github.io/Microsive/ on GitHub Pages
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/Microsive/' : '/',
}))
