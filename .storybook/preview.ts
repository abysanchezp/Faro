import type { Preview } from '@storybook/react-vite'
// Carga Tailwind para que los componentes se vean igual que en la app.
import '../src/index.css'

const preview: Preview = {
  parameters: {
    controls: { expanded: true },
    // Complemento de accesibilidad: cada historia muestra sus fallos en el panel «Accessibility».
    // Con test: 'error', un fallo cuenta como prueba fallida cuando las historias se ejecutan como pruebas.
    a11y: { test: 'error' },
    options: {
      storySort: { order: ['Status', 'Fundamentos', 'Componentes'] },
    },
  },
  tags: ['autodocs'],
}

export default preview
