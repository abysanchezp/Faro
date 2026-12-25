import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { expectFocusVisible, expectMinTargetSize, tabOut } from '../stories/keyboard'
import RemindersScreen from './recordatorios'

const meta = {
  title: 'Pantallas/Recordatorios',
  component: RemindersScreen,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof RemindersScreen>

export default meta
type Story = StoryObj<typeof meta>

/** Los recordatorios de la medicación, con un interruptor por toma. */
export const PorDefecto: Story = {}

/**
 * Teclado (regla 2 de docs/accesibilidad.md): Tab recorre los interruptores en el orden en que se leen,
 * con el anillo doble visible; Espacio cambia cada uno y el recuento se actualiza.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const switches = canvas.getAllByRole('switch')
    await expect(switches).toHaveLength(4)
    for (const item of switches) {
      await userEvent.tab()
      await expectFocusVisible(item)
      // La casilla invisible mide lo que el carril, pero lo que responde al toque
      // es toda la <label>: el carril y su texto. Esa es la zona que se mide (regla 5).
      await expectMinTargetSize(item.closest('label') as HTMLElement)
    }
    await tabOut()

    const magnesium = canvas.getByRole('switch', { name: 'Magnesio a las 22:00' })
    await expect(magnesium).not.toBeChecked()
    await expect(canvas.getByText('2 de 4 activos')).toBeVisible()
    magnesium.focus()
    await userEvent.keyboard(' ')
    await expect(magnesium).toBeChecked()
    await expect(canvas.getByText('3 de 4 activos')).toBeVisible()
    await userEvent.keyboard(' ')
    await expect(magnesium).not.toBeChecked()
  },
}
