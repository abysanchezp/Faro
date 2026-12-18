import type { Meta, StoryObj } from '@storybook/react-vite'
import { tabOut, tabTo } from '../stories/keyboard'
import { Button, FieldMessage } from '@/components'

const meta = {
  title: 'Componentes/FieldMessage',
  component: FieldMessage,
  args: { children: 'No lo compartiremos con nadie.' },
  decorators: [(Story) => <div className="max-w-size-container-sm"><Story /></div>],
} satisfies Meta<typeof FieldMessage>

export default meta
type Story = StoryObj<typeof meta>

/** Mensaje por defecto: una ayuda. Prueba a cambiar sus opciones en el panel de controles. */
export const PorDefecto: Story = {}

export const Colores: Story = {
  render: () => (
    <div className="flex flex-col gap-space-md">
      <FieldMessage color="neutral">No lo compartiremos con nadie.</FieldMessage>
      <FieldMessage color="error">Escribe un peso mayor que 0.</FieldMessage>
    </div>
  ),
}

/**
 * Prueba de teclado (regla 2 de docs/accesibilidad.md): el mensaje no es un control,
 * así que Tab se lo salta y va directamente al botón que hay después.
 */
export const Teclado: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-space-md">
      <FieldMessage color="error">Escribe un peso mayor que 0.</FieldMessage>
      <Button size="sm">Guardar</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    await tabTo(canvas.getByRole('button', { name: 'Guardar' }))
    await tabOut()
  },
}
