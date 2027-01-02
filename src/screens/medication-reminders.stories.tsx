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

/** La pantalla tal como la ve la usuaria: un interruptor por toma, los dos primeros activados. */
export const PorDefecto: Story = {}

/**
 * Teclado (regla 2 de docs/accesibilidad.md): Tab recorre los interruptores en orden, con el
 * anillo de foco visible; Espacio cambia el que tiene el foco y, después del último, el foco sale.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const vitaminD = canvas.getByRole('switch', { name: 'Vitamina D · 9:00' })
    const calcium = canvas.getByRole('switch', { name: 'Calcio · 14:00' })
    const magnesium = canvas.getByRole('switch', { name: 'Magnesio · 21:00' })

    await expect(vitaminD).toBeChecked()
    await expect(calcium).toBeChecked()
    await expect(magnesium).not.toBeChecked()

    // La zona que responde al toque es toda la <label>: el carril y su texto (regla 5).
    for (const reminder of [vitaminD, calcium, magnesium]) {
      await userEvent.tab()
      await expectFocusVisible(reminder)
      await expectMinTargetSize(reminder.closest('label') as HTMLElement)
    }

    await userEvent.keyboard(' ')
    await expect(magnesium).toBeChecked()
    await userEvent.keyboard(' ')
    await expect(magnesium).not.toBeChecked()

    await tabOut()
  },
}
