import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'fs'
import path from 'path'

// Custom plugin: serve /assets/ from parent directory in dev
function parentAssetsPlugin() {
  return {
    name: 'parent-assets',
    configureServer(server: any) {
      server.middlewares.use((req: any, res: any, next: any) => {
        if (req.url && req.url.startsWith('/assets/')) {
          const filePath = path.resolve('..', req.url.slice(1))
          if (fs.existsSync(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=3600')
            const ext = path.extname(filePath).toLowerCase()
            const mimeTypes: Record<string, string> = {
              '.webp': 'image/webp',
              '.png': 'image/png',
              '.jpg': 'image/jpeg',
              '.jpeg': 'image/jpeg',
              '.svg': 'image/svg+xml',
              '.gif': 'image/gif',
            }
            const mime = mimeTypes[ext] || 'application/octet-stream'
            res.setHeader('Content-Type', mime)
            fs.createReadStream(filePath).pipe(res)
            return
          }
        }
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    parentAssetsPlugin(),
  ],
  base: './',
  server: {
    port: 5173,
  },
  build: {
    outDir: 'dist',
  },
})
