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

/** La pantalla con los recordatorios de la medicación, cada uno con su interruptor. */
export const PorDefecto: Story = {}

/**
 * Teclado (regla 2 de docs/accesibilidad.md): Tab recorre los interruptores en orden, con el anillo
 * doble visible, y Espacio activa o desactiva cada uno.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const switches = canvas.getAllByRole('switch')
    await expect(switches).toHaveLength(4)
    const omega = canvas.getByRole('switch', { name: 'Omega 3, 14:00' })
    for (const control of switches) {
      await userEvent.tab()
      await expectFocusVisible(control)
      // Lo que responde al toque es toda la <label>: el carril y su texto (regla 5).
      await expectMinTargetSize(control.closest('label') as HTMLElement)
      if (control === omega) {
        await expect(omega).not.toBeChecked()
        await userEvent.keyboard(' ')
        await expect(omega).toBeChecked()
        await userEvent.keyboard(' ')
        await expect(omega).not.toBeChecked()
      }
    }
    await tabOut()
  },
}
