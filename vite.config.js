import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ⚠️  Change the `base` value to match your GitHub repo name.
// Example: if your repo is github.com/yourname/nodejs-slideshow
//          then base should be '/nodejs-slideshow/'
export default defineConfig({
  plugins: [react()],
  base: '/nodejs-slideshow/',
})
