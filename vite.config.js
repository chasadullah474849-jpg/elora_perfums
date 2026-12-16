import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// 1. Comment out or delete any devtools import if present:
// import devtools from 'vite-plugin-devtools' 

export default defineConfig({
  plugins: [
    react(),
    // 2. Remove or comment out devtools() from here:
    // devtools(),
  ],
})