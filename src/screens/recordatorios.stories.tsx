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

const labels = ['Calcio y vitamina D · 9:00', 'Terapia hormonal · 9:00', 'Magnesio · 14:00', 'Omega 3 · 21:00']

/** Recordatorios de la medicación: un interruptor por toma, que se aplica al momento. */
export const PorDefecto: Story = {}

/**
 * Teclado (regla 2 de docs/accesibilidad.md): Tab recorre los interruptores en orden, con el
 * anillo doble visible; Espacio activa o desactiva cada uno y el resumen de la tarjeta se actualiza.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText('2 de 4 recordatorios activados')).toBeVisible()

    for (const label of labels) {
      const reminder = canvas.getByRole('switch', { name: label })
      await userEvent.tab()
      await expectFocusVisible(reminder)
      // Lo que responde al toque es toda la <label>: el carril y su texto (regla 5).
      await expectMinTargetSize(reminder.closest('label') as HTMLElement)
    }

    // El foco está en el último (Omega 3, desactivado): Espacio lo activa.
    const omega = canvas.getByRole('switch', { name: 'Omega 3 · 21:00' })
    await expect(omega).not.toBeChecked()
    await userEvent.keyboard(' ')
    await expect(omega).toBeChecked()
    await expect(canvas.getByText('3 de 4 recordatorios activados')).toBeVisible()
    await userEvent.keyboard(' ')
    await expect(omega).not.toBeChecked()
    await expect(canvas.getByText('2 de 4 recordatorios activados')).toBeVisible()

    await tabOut()
  },
}
