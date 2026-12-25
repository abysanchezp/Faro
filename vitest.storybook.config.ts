import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'
import { fileURLToPath } from 'node:url'
import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config.ts'

// Ejecuta cada historia de Storybook como una prueba, en un navegador de verdad (Chromium):
// la prueba falla si la historia da un error, si su función play no pasa (las historias
// Teclado) o si el complemento de accesibilidad encuentra un fallo (a11y.test: 'error' en
// .storybook/preview.ts). Lo usa el check de accesibilidad de npm run checks.
// Las pruebas de lógica (npm test) siguen en vitest.config.ts.
export default mergeConfig(
  viteConfig,
  defineConfig({
    plugins: [storybookTest({ configDir: fileURLToPath(new URL('./.storybook', import.meta.url)) })],
    test: {
      name: 'storybook',
      browser: {
        enabled: true,
        headless: true,
        provider: playwright(),
        instances: [{ browser: 'chromium' }],
      },
    },
  }),
)
