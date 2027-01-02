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
 * la confirmación y el foco entra en el diálogo; «Mantener cita» lo cierra y el foco vuelve al
 * botón. Después se cancela de verdad y aparece el aviso.
 */
export const Teclado: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const cancel = canvas.getByRole('button', { name: 'Cancelar cita' })

    await tabTo(cancel)
    await userEvent.keyboard('{Enter}')
    const dialog = (await canvas.findByRole('dialog')) as HTMLDialogElement
    const inDialog = within(dialog)
    await expect(dialog).toHaveAccessibleName('¿Cancelar esta cita?')
    await waitFor(() => expectFocusVisible(inDialog.getByRole('button', { name: 'Cerrar' })))

    await tabTo(inDialog.getByRole('button', { name: 'Mantener cita' }))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(false))
    await expect(document.activeElement).toBe(cancel)

    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(true))
    await waitFor(() => expectFocusVisible(inDialog.getByRole('button', { name: 'Cerrar' })))
    await tabTo(inDialog.getByRole('button', { name: 'Mantener cita' }))
    await tabTo(inDialog.getByRole('button', { name: 'Cancelar cita' }))
    await userEvent.keyboard('{Enter}')

    await expect(await canvas.findByRole('status')).toHaveTextContent('Cita cancelada')
    await expect(canvas.getByText('Cancelada')).toBeInTheDocument()
    await expect(canvas.queryByRole('button', { name: 'Cancelar cita' })).toBeNull()
  },
}
