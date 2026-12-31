import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { expectFocusVisible, tabTo } from '../stories/keyboard'
import AppointmentsScreen from './appointments'

const meta = {
  title: 'Pantallas/Citas',
  component: AppointmentsScreen,
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, height: '36rem' } } },
} satisfies Meta<typeof AppointmentsScreen>

export default meta
type Story = StoryObj<typeof meta>

/** La próxima cita, con el botón para cancelarla. */
export const PorDefecto: Story = {}

/**
 * Prueba de teclado (regla 2 de docs/accesibilidad.md): Tab llega a «Cancelar cita», Enter abre
 * la confirmación, «Mantener cita» la cierra sin cancelar y devuelve el foco, y al confirmar
 * aparece el aviso, que se cierra con su botón.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const opener = canvas.getByRole('button', { name: 'Cancelar cita' })

    // Abrir y mantener la cita.
    await tabTo(opener)
    await userEvent.keyboard('{Enter}')
    const dialog = (await canvas.findByRole('dialog')) as HTMLDialogElement
    const inDialog = within(dialog)
    await expect(dialog).toHaveAccessibleName('¿Cancelar esta cita?')
    await waitFor(() => expectFocusVisible(inDialog.getByRole('button', { name: 'Cerrar' })))
    await tabTo(inDialog.getByRole('button', { name: 'Mantener cita' }))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(false))
    await expect(document.activeElement).toBe(opener)
    await expect(canvas.getByText('Confirmada')).toBeInTheDocument()

    // Abrir de nuevo y cancelar la cita.
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(true))
    await waitFor(() => expectFocusVisible(inDialog.getByRole('button', { name: 'Cerrar' })))
    await tabTo(inDialog.getByRole('button', { name: 'Mantener cita' }))
    await tabTo(inDialog.getByRole('button', { name: 'Cancelar cita' }))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(false))

    await expect(canvas.getByText('Cancelada')).toBeInTheDocument()
    await expect(canvas.queryByRole('button', { name: 'Cancelar cita' })).not.toBeInTheDocument()
    await expect(await canvas.findByText('Cita cancelada')).toBeInTheDocument()

    // Cerrar el aviso con el teclado.
    await tabTo(canvas.getByRole('button', { name: 'Cerrar aviso' }))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(canvas.queryByText('Cita cancelada')).not.toBeInTheDocument())
  },
}
