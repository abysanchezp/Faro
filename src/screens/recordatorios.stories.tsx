import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { expectFocusVisible, expectMinTargetSize, tabOut } from '../stories/keyboard'
import MedicationReminders from './recordatorios'

const meta = {
  title: 'Pantallas/Recordatorios',
  component: MedicationReminders,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof MedicationReminders>

export default meta
type Story = StoryObj<typeof meta>

/** Los recordatorios de la medicación, agrupados por momento del día. */
export const PorDefecto: Story = {}

/**
 * Teclado (regla 2 de docs/accesibilidad.md): Tab recorre los interruptores en el orden
 * de lectura con el anillo visible, Espacio cambia cada uno y el resumen se actualiza.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const labels = ['Vitamina D a las 9:00', 'Calcio a las 9:00', 'Magnesio a las 22:00', 'Omega 3 a las 22:00']
    const switches = labels.map((name) => canvas.getByRole('switch', { name }))

    // Lo que responde al toque es toda la <label> del interruptor (carril y texto): esa es la
    // zona que se mide (regla 5), como en la historia Teclado de Switch.
    for (const reminder of switches) {
      await userEvent.tab()
      await expectFocusVisible(reminder)
      await expectMinTargetSize(reminder.closest('label') as HTMLElement)
    }
    await tabOut()

    await expect(canvas.getByText('3 de 4 recordatorios activos')).toBeInTheDocument()
    const magnesium = canvas.getByRole('switch', { name: 'Magnesio a las 22:00' })
    await expect(magnesium).not.toBeChecked()
    magnesium.focus()
    await userEvent.keyboard(' ')
    await expect(magnesium).toBeChecked()
    await expect(canvas.getByText('4 de 4 recordatorios activos')).toBeInTheDocument()
    await userEvent.keyboard(' ')
    await expect(magnesium).not.toBeChecked()
  },
}
