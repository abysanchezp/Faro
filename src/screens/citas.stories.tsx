import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { expectFocusVisible, tabTo } from '../stories/keyboard'
import AppointmentsScreen from './citas'

const meta = {
  title: 'Pantallas/Citas',
  component: AppointmentsScreen,
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, height: '40rem' } } },
} satisfies Meta<typeof AppointmentsScreen>

export default meta
type Story = StoryObj<typeof meta>

/** La pantalla con dos citas, cada una con su botón para cancelarla. */
export const Citas: Story = {}

/**
 * Teclado: Tab llega al botón de la primera cita, Enter abre el diálogo de confirmación,
 * «Mantener cita» lo cierra sin cambios y el foco vuelve al botón. Después se cancela de verdad
 * y aparece el aviso.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const [firstCancel] = canvas.getAllByRole('button', { name: 'Cancelar cita' })

    await tabTo(firstCancel)
    await userEvent.keyboard('{Enter}')
    let dialog = (await canvas.findByRole('dialog')) as HTMLDialogElement
    await expect(dialog).toHaveAccessibleName('¿Cancelar esta cita?')
    await waitFor(() => expectFocusVisible(within(dialog).getByRole('button', { name: 'Cerrar' })))

    await tabTo(within(dialog).getByRole('button', { name: 'Mantener cita' }))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(false))
    await expect(document.activeElement).toBe(firstCancel)
    await expect(canvas.getAllByRole('button', { name: 'Cancelar cita' })).toHaveLength(2)

    await userEvent.keyboard('{Enter}')
    dialog = (await canvas.findByRole('dialog')) as HTMLDialogElement
    await waitFor(() => expectFocusVisible(within(dialog).getByRole('button', { name: 'Cerrar' })))
    await tabTo(within(dialog).getByRole('button', { name: 'Mantener cita' }))
    await tabTo(within(dialog).getByRole('button', { name: 'Cancelar cita' }))
    await userEvent.keyboard('{Enter}')

    await expect(await canvas.findByRole('status')).toHaveTextContent('Cita cancelada')
    await expect(canvas.getAllByRole('button', { name: 'Cancelar cita' })).toHaveLength(1)
  },
}
