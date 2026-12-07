import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',          // відносні шляхи, щоб працювало на GitHub Pages
  build: {
    outDir: 'build'    // зібраний сайт лежить в папці build
  }
})
