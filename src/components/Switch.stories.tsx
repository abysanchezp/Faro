import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Switch } from './Switch'

const meta = {
  title: 'Componentes/Switch',
  component: Switch,
  args: { label: 'Recordatorio activo', checked: true },
  // Mantiene el estado para que el interruptor se pueda pulsar en Storybook.
  render: function Render(args) {
    const [checked, setChecked] = useState(args.checked)
    return <Switch {...args} checked={checked} onChange={setChecked} className="max-w-sm" />
  },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

/** Interruptor por defecto. Púlsalo o cambia sus opciones en el panel de controles. */
export const PorDefecto: Story = {}

export const Apagado: Story = {
  args: { checked: false },
}

export const ConDescripcion: Story = {
  name: 'Con descripción',
  args: { label: 'Avisarme a las 09:00', description: 'Todos los días, con el desayuno' },
}

export const Tamanos: Story = {
  name: 'Tamaños',
  render: () => (
    <div className="flex max-w-sm flex-col gap-4">
      <Switch label="Pequeño" size="sm" checked />
      <Switch label="Mediano" size="md" checked />
    </div>
  ),
}

export const Desactivado: Story = {
  args: { disabled: true },
}
