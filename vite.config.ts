import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const isGitHubPages =
  process.env.GITHUB_ACTIONS === 'true' && process.env.VERCEL !== '1'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: isGitHubPages ? '/hazim-bashir-portfolio/' : '/',
})
