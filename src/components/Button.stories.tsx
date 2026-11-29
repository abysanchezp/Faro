import { IconPlayerPlay, IconPlus, IconTrash } from '@tabler/icons-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { controlIcono } from '../stories/iconos'
import { Button } from './Button'

const meta = {
  title: 'Componentes/Button',
  component: Button,
  args: { children: 'Botón' },
  argTypes: { icon: controlIcono },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

/** Botón por defecto. Prueba a cambiar sus opciones en el panel de controles. */
export const PorDefecto: Story = {}

export const Variantes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} variant="solid">Solid</Button>
      <Button {...args} variant="soft">Soft</Button>
      <Button {...args} variant="outline">Outline</Button>
      <Button {...args} variant="ghost">Ghost</Button>
      <Button {...args} variant="danger">Danger</Button>
    </div>
  ),
}

export const Tamanos: Story = {
  name: 'Tamaños',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} size="sm">Pequeño</Button>
      <Button {...args} size="md">Mediano</Button>
      <Button {...args} size="lg">Grande</Button>
    </div>
  ),
}

export const ConIcono: Story = {
  name: 'Con icono',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} icon={IconPlus}>Icono a la izquierda</Button>
      <Button {...args} icon={IconPlayerPlay} iconPosition="right">Icono a la derecha</Button>
      <Button {...args} variant="danger" icon={IconTrash}>Borrar</Button>
    </div>
  ),
}

export const Estados: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args}>Normal</Button>
      <Button {...args} loading>Guardando</Button>
      <Button {...args} disabled>Desactivado</Button>
    </div>
  ),
}

export const AnchoCompleto: Story = {
  name: 'Ancho completo',
  args: { fullWidth: true, children: 'Ocupa todo el ancho' },
}
