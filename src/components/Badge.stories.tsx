import { IconAlertTriangle, IconCheck } from '@tabler/icons-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { tabOut, tabTo } from '../stories/keyboard'
import { Button } from './Button'
import { controlIcono } from '../stories/iconos'
import { Badge } from './Badge'

const colores = ['neutral', 'brand', 'success', 'warning', 'error', 'info'] as const

const meta = {
  title: 'Componentes/Badge',
  component: Badge,
  args: { children: 'Etiqueta' },
  argTypes: { iconStart: { ...controlIcono, description: 'Icono delante del texto.' } },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

/** Etiqueta por defecto. Prueba a cambiar sus opciones en el panel de controles. */
export const PorDefecto: Story = {}

export const Colores: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-space-sm">
      {colores.map((color) => (
        <Badge key={color} {...args} color={color}>{color}</Badge>
      ))}
    </div>
  ),
}

export const Variantes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-space-md">
      {(['ghost', 'primary', 'secondary'] as const).map((variant) => (
        <div key={variant} className="flex flex-wrap items-center gap-space-sm">
          {colores.map((color) => (
            <Badge key={color} {...args} variant={variant} color={color}>{variant}</Badge>
          ))}
        </div>
      ))}
    </div>
  ),
}

export const Tamanos: Story = {
  name: 'Tamaños',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-space-sm">
      <Badge {...args} color="brand" size="sm">Pequeño</Badge>
      <Badge {...args} color="brand" size="md">Mediano</Badge>
    </div>
  ),
}

export const ConIcono: Story = {
  name: 'Con icono',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-space-sm">
      <Badge {...args} color="success" iconStart={IconCheck}>Completado</Badge>
      <Badge {...args} color="warning" iconStart={IconAlertTriangle}>Pendiente</Badge>
    </div>
  ),
}

/**
 * Prueba de teclado (regla 2 de docs/accesibilidad.md): las etiquetas no son controles,
 * así que Tab se las salta y va directamente al botón que hay después.
 */
export const Teclado: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-space-sm">
      <Badge {...args} color="success" iconStart={IconCheck}>Completado</Badge>
      <Badge {...args} color="warning" iconStart={IconAlertTriangle}>Pendiente</Badge>
      <Button size="sm">Ver detalle</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    await tabTo(canvas.getByRole('button', { name: 'Ver detalle' }))
    await tabOut()
  },
}
