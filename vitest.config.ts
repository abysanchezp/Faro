import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config.ts'

// Pruebas de lógica de los componentes (npm test). Usa la configuración de Vite,
// con el alias @, y un navegador simulado (jsdom). Las pruebas de teclado y de
// accesibilidad están en las historias de Storybook, no aquí.
export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      include: ['src/**/*.test.tsx'],
      setupFiles: ['src/test/setup.ts'],
    },
  }),
)
