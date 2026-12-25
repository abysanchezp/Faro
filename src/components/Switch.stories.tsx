import type { Meta, StoryObj } from '@storybook/react-vite'
import { Switch } from './Switch'

const meta = {
  title: 'Componentes/Switch',
  component: Switch,
  args: { label: 'Recordatorio de vitamina D', defaultChecked: true },
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

/** Interruptor por defecto. Prueba a cambiar sus opciones en el panel de controles. */
export const PorDefecto: Story = {}

export const ConAyuda: Story = {
  name: 'Con ayuda',
  args: { hint: 'Todos los días a las 9:00' },
}

export const Tamanos: Story = {
  name: 'Tamaños',
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Switch {...args} size="sm" label="Pequeño" />
      <Switch {...args} size="md" label="Mediano" />
    </div>
  ),
}

export const Estados: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Switch label="Activado" defaultChecked />
      <Switch label="Desactivado" />
      <Switch label="Bloqueado y activado" disabled defaultChecked />
      <Switch label="Bloqueado y desactivado" disabled />
    </div>
  ),
}

/** Sin etiqueta visible. La etiqueta se sigue leyendo en los lectores de pantalla. */
export const SinEtiqueta: Story = {
  name: 'Sin etiqueta visible',
  args: { hideLabel: true },
}
