import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Switch } from './Switch'

const meta = {
  title: 'Componentes/Switch',
  component: Switch,
  args: { label: 'Recordatorio de la mañana' },
  argTypes: { onChange: { action: 'onChange' } },
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

/** Interruptor por defecto. Pulsa sobre él o sobre su etiqueta para cambiarlo. */
export const PorDefecto: Story = {}

export const ConDescripcion: Story = {
  name: 'Con descripción',
  args: { label: 'Vitamina D', description: '1 cápsula · 09:00', defaultChecked: true },
}

export const Tamanos: Story = {
  name: 'Tamaños',
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Switch {...args} size="sm" label="Pequeño" defaultChecked />
      <Switch {...args} size="md" label="Mediano" defaultChecked />
    </div>
  ),
}

export const Estados: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Switch {...args} label="Apagado" />
      <Switch {...args} label="Encendido" defaultChecked />
      <Switch {...args} label="Desactivado y apagado" disabled />
      <Switch {...args} label="Desactivado y encendido" disabled defaultChecked />
    </div>
  ),
}

/** El estado se guarda fuera del interruptor, con checked y onChange. */
export const Controlado: Story = {
  render: function Render(args) {
    const [encendido, setEncendido] = useState(false)
    return (
      <div className="flex flex-col gap-2">
        <Switch {...args} checked={encendido} onChange={setEncendido} />
        <p className="text-sm text-gray-600">Estado: {encendido ? 'encendido' : 'apagado'}</p>
      </div>
    )
  },
}
