import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { expectFocusVisible, tabTo } from '../stories/keyboard'
import AppointmentsScreen from './citas'

const meta = {
  title: 'Pantallas/Citas',
  component: AppointmentsScreen,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof AppointmentsScreen>

export default meta
type Story = StoryObj<typeof meta>

/** Las próximas citas, cada una con su botón para cancelarla. */
export const Principal: Story = {}

/** Cancelar una cita con el teclado: se abre la confirmación, se confirma y un aviso lo cuenta. */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const cancelButtons = canvas.getAllByRole('button', { name: 'Cancelar cita' })
    await expect(cancelButtons).toHaveLength(3)

    // Primero se arrepiente: «Mantener cita» cierra sin cancelar y el foco vuelve al botón.
    await tabTo(cancelButtons[0])
    await userEvent.keyboard('{Enter}')
    let dialog = (await canvas.findByRole('dialog')) as HTMLDialogElement
    let inDialog = within(dialog)
    await expect(dialog).toHaveAccessibleName('¿Cancelar esta cita?')
    await waitFor(() => expectFocusVisible(inDialog.getByRole('button', { name: 'Cerrar' })))
    await tabTo(inDialog.getByRole('button', { name: 'Mantener cita' }))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(false))
    await expect(document.activeElement).toBe(cancelButtons[0])
    await expect(canvas.getAllByRole('button', { name: 'Cancelar cita' })).toHaveLength(3)

    // Después la cancela de verdad.
    await userEvent.keyboard('{Enter}')
    dialog = (await canvas.findByRole('dialog')) as HTMLDialogElement
    inDialog = within(dialog)
    await waitFor(() => expectFocusVisible(inDialog.getByRole('button', { name: 'Cerrar' })))
    await tabTo(inDialog.getByRole('button', { name: 'Mantener cita' }))
    await tabTo(inDialog.getByRole('button', { name: 'Cancelar cita' }))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(false))

    await expect(await canvas.findByRole('status')).toHaveTextContent('Cita cancelada')
    await expect(canvas.queryByRole('heading', { name: 'Revisión ginecológica' })).toBeNull()
    await expect(canvas.getAllByRole('button', { name: 'Cancelar cita' })).toHaveLength(2)
  },
}
