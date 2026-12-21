import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Bundle dependencies into the short-lived prerender build so it does not depend on how Node resolves them.
  ssr: { noExternal: true },
  build: { assetsInlineLimit: 0 },
})
