import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { tabOut, tabTo } from '../stories/keyboard'
import { Button } from './Button'
import { Textarea } from './Textarea'

const meta = {
  title: 'Componentes/Textarea',
  component: Textarea,
  args: { label: 'Notas', placeholder: 'Cómo te has sentido hoy' },
  decorators: [(Story) => <div className="max-w-size-container-sm"><Story /></div>],
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

/** Área de texto por defecto, de 4 líneas. Prueba a cambiar sus opciones en el panel de controles. */
export const PorDefecto: Story = {}

export const ConAyuda: Story = {
  name: 'Con ayuda',
  args: {
    label: 'Mensaje para tu entrenadora',
    placeholder: 'Escribe tu duda',
    hint: 'Te responderá en menos de 24 horas.',
  },
}

export const Estados: Story = {
  render: (args) => (
    <div className="flex flex-col gap-space-lg">
      <Textarea {...args} label="Normal" />
      <Textarea {...args} label="Con error" defaultValue="" invalid errorMessage="Escribe al menos una frase para que podamos ayudarte." />
      <Textarea {...args} label="Desactivado" disabled defaultValue="No se puede editar" rows={2} />
    </div>
  ),
}

/**
 * Prueba de teclado (regla 2 de docs/accesibilidad.md): Tab llega al área de texto con el anillo
 * doble; Enter escribe una línea nueva en lugar de enviar; el área desactivada se salta.
 */
export const Teclado: Story = {
  render: (args) => (
    <div className="flex flex-col gap-space-lg">
      <Textarea {...args} label="Notas" />
      <Textarea {...args} label="Desactivado" disabled defaultValue="No se puede editar" rows={2} />
      <Button>Guardar</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    const notas = canvas.getByLabelText('Notas')

    await tabTo(notas)
    await userEvent.keyboard('Primera línea{Enter}Segunda línea')
    await expect(notas).toHaveValue('Primera línea\nSegunda línea')
    // El área desactivada se salta y el foco pasa al botón.
    await tabTo(canvas.getByRole('button', { name: 'Guardar' }))
    await tabOut()
  },
}
