import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' deixa o build funcionar tanto no Netlify quanto no GitHub Pages
// (que publica em /nome-do-repositorio/).
export default defineConfig({
  base: './',
  plugins: [react()],
})
