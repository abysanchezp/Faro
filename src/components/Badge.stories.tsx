import { IconAlertTriangle, IconCheck } from '@tabler/icons-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { controlIcono } from '../stories/iconos'
import { Badge } from './Badge'

const colores = ['gray', 'teal', 'green', 'amber', 'red', 'blue', 'violet'] as const

const meta = {
  title: 'Componentes/Badge',
  component: Badge,
  args: { children: 'Etiqueta' },
  argTypes: { icon: controlIcono },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

/** Etiqueta por defecto. Prueba a cambiar sus opciones en el panel de controles. */
export const PorDefecto: Story = {}

export const Colores: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      {colores.map((color) => (
        <Badge key={color} {...args} color={color}>{color}</Badge>
      ))}
    </div>
  ),
}

export const Variantes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      {(['soft', 'solid', 'outline'] as const).map((variant) => (
        <div key={variant} className="flex flex-wrap items-center gap-2">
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
    <div className="flex flex-wrap items-center gap-2">
      <Badge {...args} color="teal" size="sm">Pequeño</Badge>
      <Badge {...args} color="teal" size="md">Mediano</Badge>
    </div>
  ),
}

export const ConIcono: Story = {
  name: 'Con icono',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge {...args} color="green" icon={IconCheck}>Completado</Badge>
      <Badge {...args} color="amber" icon={IconAlertTriangle}>Pendiente</Badge>
    </div>
  ),
}
