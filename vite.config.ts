import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // Alias @ → src: los componentes se importan siempre con '@/components'.
    // Está también en tsconfig.app.json (paths) y en .storybook/main.ts.
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: {
    port: 3000,
    // Si el puerto 3000 está ocupado, Vite avisa con un error en lugar de usar otro.
    strictPort: true,
  },
  preview: {
    port: 3000,
    strictPort: true,
  },
})
