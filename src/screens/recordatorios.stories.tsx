import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { expectFocusVisible, expectMinTargetSize, tabOut } from '../stories/keyboard'
import Reminders from './recordatorios'

const meta = {
  title: 'Pantallas/Recordatorios',
  component: Reminders,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Reminders>

export default meta
type Story = StoryObj<typeof meta>

/** Los recordatorios de la medicación, agrupados por la mañana y por la noche. Cada uno se activa o se desactiva al momento. */
export const PorDefecto: Story = {}

/**
 * Teclado (regla 2 de docs/accesibilidad.md): Tab recorre los interruptores en el orden de lectura,
 * con el anillo doble visible, y Espacio activa o desactiva cada uno. El resumen de arriba se actualiza.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const names = ['Vitamina D', 'Calcio', 'Omega 3', 'Magnesio', 'Melatonina']
    const switches = names.map((name) => canvas.getByRole('switch', { name }))

    for (const reminder of switches) {
      await userEvent.tab()
      await expectFocusVisible(reminder)
      // La casilla invisible queda dentro del carril (44 × 20 px), pero lo que responde al toque es toda la <label>: el carril y su texto (regla 5).
      await expectMinTargetSize(reminder.closest('label') as HTMLElement)
    }
    await tabOut()

    await expect(canvas.getByText(/Tienes 3 de 5 activados/)).toBeInTheDocument()

    // Omega 3 empieza desactivado: Espacio lo activa y el resumen lo cuenta.
    const omega = canvas.getByRole('switch', { name: 'Omega 3' })
    await expect(omega).not.toBeChecked()
    omega.focus()
    await userEvent.keyboard(' ')
    await expect(omega).toBeChecked()
    await expect(canvas.getByText(/Tienes 4 de 5 activados/)).toBeInTheDocument()

    // Vitamina D empieza activada: Espacio la desactiva.
    const vitaminD = canvas.getByRole('switch', { name: 'Vitamina D' })
    vitaminD.focus()
    await userEvent.keyboard(' ')
    await expect(vitaminD).not.toBeChecked()
    await expect(canvas.getByText(/Tienes 3 de 5 activados/)).toBeInTheDocument()
  },
}
