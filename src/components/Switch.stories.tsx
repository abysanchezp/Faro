import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent } from 'storybook/test'
import { expectFocusVisible, expectMinTargetSize, tabOut, tabTo } from '../stories/keyboard'
import { Button, Switch } from '@/components'

const meta = {
  title: 'Componentes/Switch',
  component: Switch,
  args: { label: 'Recordatorios de la medicación', onChange: fn() },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

/** Interruptor por defecto, desactivado. Pulsa en él o en su texto para cambiarlo. */
export const PorDefecto: Story = {}

/** Estado checked: carril de marca y círculo blanco a la derecha. */
export const Activado: Story = {
  args: { defaultChecked: true },
}

/** Estado disabled, apagado y encendido: no recibe el foco ni se puede cambiar. */
export const Desactivado: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-space-md">
      <Switch {...args} disabled label="Avisos por correo" />
      <Switch {...args} disabled defaultChecked label="Recordatorios de la medicación" />
    </div>
  ),
}

/** La pantalla controla el valor con checked y onChange, y lo usa para otras cosas. */
export const Controlado: Story = {
  render: function Render(args) {
    const [checked, setChecked] = useState(true)
    return (
      <div className="flex flex-col items-start gap-space-sm">
        <Switch {...args} checked={checked} onChange={(event) => setChecked(event.target.checked)} />
        <p className="text-body text-text-neutral-subtle">
          {checked ? 'Te avisaremos a la hora de cada toma.' : 'No recibirás recordatorios.'}
        </p>
      </div>
    )
  },
}

/** Varios interruptores, uno debajo de otro y con el mismo hueco. */
export const Lista: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-space-md">
      <Switch {...args} defaultChecked label="Recordatorios de la medicación" />
      <Switch {...args} label="Recordatorio de entrenamiento" />
      <Switch {...args} label="Avisos por correo" />
    </div>
  ),
}

/**
 * Teclado (regla 2 de docs/accesibilidad.md): Tab llega al interruptor con el anillo doble visible,
 * Espacio lo cambia, Enter no lo cambia y el interruptor desactivado se salta.
 */
export const Teclado: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-space-md">
      <Switch {...args} label="Recordatorios de la medicación" />
      <Switch {...args} disabled label="Avisos por correo" />
      <Button size="sm">Guardar</Button>
    </div>
  ),
  play: async ({ canvas, args }) => {
    const reminders = canvas.getByRole('switch', { name: 'Recordatorios de la medicación' })
    // La casilla invisible queda dentro del borde del carril (44 × 20 px), pero lo que responde
    // al toque es toda la <label>: el carril y su texto. Esa es la zona que se mide (regla 5).
    await userEvent.tab()
    await expectFocusVisible(reminders)
    await expectMinTargetSize(reminders.closest('label') as HTMLElement)
    await expect(reminders).not.toBeChecked()
    await userEvent.keyboard(' ')
    await expect(reminders).toBeChecked()
    await expect(args.onChange).toHaveBeenCalledTimes(1)
    await userEvent.keyboard('{Enter}')
    await expect(reminders).toBeChecked()
    await userEvent.keyboard(' ')
    await expect(reminders).not.toBeChecked()
    // El interruptor desactivado se salta: el siguiente es el botón.
    await tabTo(canvas.getByRole('button', { name: 'Guardar' }))
    await tabOut()
  },
}
