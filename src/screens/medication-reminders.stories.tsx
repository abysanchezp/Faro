import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { expectFocusVisible, expectMinTargetSize, tabOut } from '../stories/keyboard'
import MedicationRemindersScreen from './medication-reminders'

const meta = {
  title: 'Pantallas/Recordatorios',
  component: MedicationRemindersScreen,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof MedicationRemindersScreen>

export default meta
type Story = StoryObj<typeof meta>

/** La pantalla tal cual: cuatro recordatorios agrupados por momento del día. */
export const PorDefecto: Story = {}

/**
 * Teclado (regla 2 de docs/accesibilidad.md): Tab recorre los interruptores en el orden en que se leen,
 * con el anillo doble visible, y Espacio activa o desactiva cada uno.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const labels = ['Vitamina D a las 9:00', 'Calcio a las 9:00', 'Omega 3 a las 14:00', 'Magnesio a las 22:30']
    for (const name of labels) {
      const reminder = canvas.getByRole('switch', { name })
      await userEvent.tab()
      await expectFocusVisible(reminder)
      // Lo que responde al toque es toda la <label>: el carril y su texto (regla 5).
      await expectMinTargetSize(reminder.closest('label') as HTMLElement)
    }

    // Espacio cambia el que tiene el foco: Omega 3 empieza desactivado.
    const omega = canvas.getByRole('switch', { name: 'Omega 3 a las 14:00' })
    omega.focus()
    await expect(omega).not.toBeChecked()
    await userEvent.keyboard(' ')
    await expect(omega).toBeChecked()
    await userEvent.keyboard(' ')
    await expect(omega).not.toBeChecked()

    // Después del último interruptor no hay nada más que se pueda usar.
    canvas.getByRole('switch', { name: 'Magnesio a las 22:30' }).focus()
    await tabOut()
  },
}
