import type { Preview } from '@storybook/react-vite'
// Carga Tailwind para que los componentes se vean igual que en la app.
import '../src/index.css'

const preview: Preview = {
  parameters: {
    controls: { expanded: true },
    // Complemento de accesibilidad: cada historia muestra sus fallos en el panel «Accessibility».
    // Con test: 'error', un fallo cuenta como prueba fallida cuando las historias se ejecutan como pruebas.
    // target-size (zona táctil mínima, regla 5 de docs/accesibilidad.md) viene desactivada en axe:
    // se activa para que el panel compruebe que todo lo que se pulsa mide al menos 24 × 24 px.
    a11y: {
      test: 'error',
      config: { rules: [{ id: 'target-size', enabled: true }] },
    },
    options: {
      storySort: { order: ['Status', 'Fundamentos', 'Componentes'] },
    },
  },
  tags: ['autodocs'],
}

export default preview
