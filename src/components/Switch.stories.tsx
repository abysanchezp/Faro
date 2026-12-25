import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Switch } from './Switch'

const meta = {
  title: 'Componentes/Switch',
  component: Switch,
  args: { label: 'Recordatorio de vitamina D', hint: 'Todos los días a las 09:00' },
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

/** Interruptor por defecto. Prueba a cambiar sus opciones en el panel de controles. */
export const PorDefecto: Story = {}

export const Activado: Story = {
  args: { defaultChecked: true },
}

export const SinAyuda: Story = {
  name: 'Sin texto de ayuda',
  args: { hint: undefined },
}

export const Tamanos: Story = {
  name: 'Tamaños',
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Switch {...args} size="sm" label="Pequeño" defaultChecked />
      <Switch {...args} size="md" label="Mediano" defaultChecked />
      <Switch {...args} size="lg" label="Grande" defaultChecked />
    </div>
  ),
}

export const Estados: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Switch {...args} label="Desactivado" />
      <Switch {...args} label="Activado" defaultChecked />
      <Switch {...args} label="Bloqueado y apagado" disabled />
      <Switch {...args} label="Bloqueado y encendido" disabled defaultChecked />
    </div>
  ),
}

/** Uso controlado: el estado vive fuera del interruptor, con `checked` y `onChange`. */
export const Controlado: Story = {
  render: function Render(args) {
    const [activo, setActivo] = useState(true)
    return (
      <div className="flex flex-col gap-2">
        <Switch {...args} checked={activo} onChange={(evento) => setActivo(evento.target.checked)} />
        <p className="text-sm text-gray-600">Estado: {activo ? 'activado' : 'desactivado'}</p>
      </div>
    )
  },
}
