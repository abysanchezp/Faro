import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { expectFocusVisible, tabTo } from '../stories/keyboard'
import AppointmentsScreen from './appointments'

const meta = {
  title: 'Pantallas/Citas',
  component: AppointmentsScreen,
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, height: '40rem' } } },
} satisfies Meta<typeof AppointmentsScreen>

export default meta
type Story = StoryObj<typeof meta>

/** La lista de citas pendientes, cada una con su botón para cancelarla. */
export const PorDefecto: Story = {}

/**
 * Con el teclado: se llega al botón de cancelar de la primera cita, se abre la confirmación,
 * se cancela y la cita desaparece. El aviso cuenta el resultado y el foco vuelve al título.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const [firstCancel] = canvas.getAllByRole('button', { name: 'Cancelar cita' })

    await tabTo(firstCancel)
    await userEvent.keyboard('{Enter}')
    const dialog = (await canvas.findByRole('dialog')) as HTMLDialogElement
    const inDialog = within(dialog)
    await expect(dialog).toHaveAccessibleName('¿Cancelar esta cita?')
    await waitFor(() => expectFocusVisible(inDialog.getByRole('button', { name: 'Cerrar' })))

    // Mantener la cita cierra el diálogo sin cambiar nada y devuelve el foco al botón.
    await tabTo(inDialog.getByRole('button', { name: 'Mantener la cita' }))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(false))
    await expect(document.activeElement).toBe(firstCancel)
    await expect(canvas.getAllByRole('listitem')).toHaveLength(2)

    // Ahora sí se cancela.
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(true))
    await tabTo(inDialog.getByRole('button', { name: 'Mantener la cita' }))
    await tabTo(inDialog.getByRole('button', { name: 'Cancelar cita' }))
    await userEvent.keyboard('{Enter}')

    await waitFor(() => expect(dialog.open).toBe(false))
    await expect(canvas.getAllByRole('listitem')).toHaveLength(1)
    await expect(canvas.queryByText('Revisión ginecológica')).not.toBeInTheDocument()
    await expect(await canvas.findByRole('status')).toHaveTextContent('Cita cancelada')
    await waitFor(() => expect(document.activeElement).toBe(canvas.getByRole('heading', { level: 1, name: 'Tus citas' })))

    // Desde el título, Tab llega al botón de cerrar el aviso.
    await tabTo(canvas.getByRole('button', { name: 'Cerrar aviso' }))
  },
}
