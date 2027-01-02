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

/**
 * Pulsa Tab y comprueba que el foco llega, visible, al interruptor. La zona táctil (regla 5) es
 * toda su <label>, el carril y su texto, como en la historia Teclado de Switch.
 */
async function tabToSwitch(element: HTMLElement) {
  await userEvent.tab()
  await expectFocusVisible(element)
  await expectMinTargetSize(element.closest('label') as HTMLElement)
}

/** La pantalla tal como la ve la usuaria: un interruptor por cada recordatorio. */
export const PorDefecto: Story = {}

/**
 * Teclado (regla 2 de docs/accesibilidad.md): Tab recorre los interruptores en el orden en que
 * se leen, con el anillo doble visible, y Espacio activa o desactiva cada uno al momento.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const vitaminD = canvas.getByRole('switch', { name: 'Vitamina D a las 9:00' })
    const calcium = canvas.getByRole('switch', { name: 'Calcio a las 14:00' })
    const omega3 = canvas.getByRole('switch', { name: 'Omega 3 a las 14:00' })
    const magnesium = canvas.getByRole('switch', { name: 'Magnesio a las 22:00' })

    await expect(canvas.getByText('2 de 4 recordatorios activados')).toBeInTheDocument()

    await tabToSwitch(vitaminD)
    await expect(vitaminD).toBeChecked()
    await userEvent.keyboard(' ')
    await expect(vitaminD).not.toBeChecked()
    await expect(canvas.getByText('1 de 4 recordatorios activados')).toBeInTheDocument()

    await tabToSwitch(calcium)
    await tabToSwitch(omega3)
    await expect(omega3).not.toBeChecked()
    await userEvent.keyboard(' ')
    await expect(omega3).toBeChecked()
    await expect(canvas.getByText('2 de 4 recordatorios activados')).toBeInTheDocument()

    await tabToSwitch(magnesium)
    await tabOut()
  },
}
