import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Switch } from './Switch'

const meta = {
  title: 'Componentes/Switch',
  component: Switch,
  args: {
    label: 'Vitamina D',
    description: '1 cápsula · 9:00',
    checked: true,
  },
  argTypes: { label: { control: 'text' }, description: { control: 'text' }, onChange: { action: 'cambiado' } },
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

/** Interruptor por defecto. Prueba a cambiar sus opciones en el panel de controles. */
export const PorDefecto: Story = {}

/** Interruptor que cambia de verdad al pulsarlo. */
export const Interactivo: Story = {
  render: function Render(args) {
    const [activado, setActivado] = useState(true)
    return <Switch {...args} checked={activado} onChange={setActivado} />
  },
}

export const Estados: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Switch {...args} label="Activado" checked readOnly />
      <Switch {...args} label="Desactivado" checked={false} readOnly />
      <Switch {...args} label="Activado y bloqueado" checked disabled readOnly />
      <Switch {...args} label="Desactivado y bloqueado" checked={false} disabled readOnly />
    </div>
  ),
}

export const SinDescripcion: Story = {
  name: 'Sin descripción',
  args: { description: undefined, label: 'Avisarme por la mañana' },
}
