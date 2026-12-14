import { fileURLToPath } from 'node:url'
import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  // Alias @ → src, el mismo que en vite.config.ts y tsconfig.app.json,
  // para que las historias importen los componentes con '@/components'.
  viteFinal: (viteConfig) => {
    const src = fileURLToPath(new URL('../src', import.meta.url))
    const alias = viteConfig.resolve?.alias
    viteConfig.resolve = {
      ...viteConfig.resolve,
      // Vite acepta el alias como objeto o como lista: se añade sin perder los que ya hubiera.
      alias: Array.isArray(alias) ? [...alias, { find: '@', replacement: src }] : { ...alias, '@': src },
    }
    return viteConfig
  },
}

export default config
