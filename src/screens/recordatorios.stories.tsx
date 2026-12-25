import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { expectFocusVisible, expectMinTargetSize, tabOut } from '../stories/keyboard'
import Reminders from './recordatorios'

// Las tomas de ejemplo de la pantalla, con su valor de partida.
const initialReminders = [
  { label: 'Vitamina D a las 9:00', checked: true },
  { label: 'Calcio a las 14:00', checked: true },
  { label: 'Omega 3 a las 14:00', checked: false },
  { label: 'Magnesio a las 22:00', checked: true },
]

const meta = {
  title: 'Pantallas/Recordatorios',
  component: Reminders,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Reminders>

export default meta
type Story = StoryObj<typeof meta>

/** La pantalla tal como se abre: cada toma con su interruptor. */
export const PorDefecto: Story = {}

/**
 * Teclado (regla 2 de docs/accesibilidad.md): Tab recorre los interruptores en el orden en que
 * se leen, con el anillo doble visible y una zona táctil de 24 × 24 px o más; Espacio cambia
 * el que tiene el foco, y después de los interruptores no queda nada más.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    for (const reminder of initialReminders) {
      const control = canvas.getByRole('switch', { name: reminder.label })
      await userEvent.tab()
      await expectFocusVisible(control)
      // Lo que responde al toque es toda la <label>: el carril y su texto (regla 5).
      await expectMinTargetSize(control.closest('label') as HTMLElement)
      await expect(control).toHaveProperty('checked', reminder.checked)
    }

    // Espacio cambia el último interruptor, y otra vez lo deja como estaba.
    const last = canvas.getByRole('switch', { name: initialReminders.at(-1)?.label })
    await userEvent.keyboard(' ')
    await expect(last).not.toBeChecked()
    await userEvent.keyboard(' ')
    await expect(last).toBeChecked()

    await tabOut()
  },
}
