import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { expectFocusVisible, expectMinTargetSize, tabOut } from '../stories/keyboard'
import MedicationRemindersScreen from './medication-reminders'

const meta = {
  title: 'Pantallas/Recordatorios',
  component: MedicationRemindersScreen,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof MedicationRemindersScreen>

export default meta
type Story = StoryObj<typeof meta>

/** La pantalla tal y como la ve la usuaria al entrar: dos recordatorios activados y dos no. */
export const PorDefecto: Story = {}

/**
 * Teclado (regla 2 de docs/accesibilidad.md): Tab recorre los interruptores en el orden en que
 * se leen, con el anillo doble visible, y Espacio activa o desactiva cada uno. El contador de la
 * tarjeta cambia con ellos. Se mide toda la <label> del interruptor, que es lo que responde al toque.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const names = ['Vitamina D, a las 9:00', 'Calcio, a las 14:00', 'Magnesio, a las 21:00', 'Omega 3, a las 21:00']
    for (const name of names) {
      const reminder = canvas.getByRole('switch', { name })
      await userEvent.tab()
      await expectFocusVisible(reminder)
      await expectMinTargetSize(reminder.closest('label') as HTMLElement)
    }

    const magnesium = canvas.getByRole('switch', { name: 'Magnesio, a las 21:00' })
    const card = within(canvas.getByRole('article'))
    await expect(card.getByText('2 de 4 recordatorios activados')).toBeInTheDocument()
    magnesium.focus()
    await expect(magnesium).not.toBeChecked()
    await userEvent.keyboard(' ')
    await expect(magnesium).toBeChecked()
    await expect(card.getByText('3 de 4 recordatorios activados')).toBeInTheDocument()
    await userEvent.keyboard(' ')
    await expect(magnesium).not.toBeChecked()

    canvas.getByRole('switch', { name: 'Omega 3, a las 21:00' }).focus()
    await tabOut()
  },
}
