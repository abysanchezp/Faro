import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { expectFocusVisible, tabTo } from '../stories/keyboard'
import AppointmentsScreen from './appointments'

const meta = {
  title: 'Pantallas/Citas',
  component: AppointmentsScreen,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof AppointmentsScreen>

export default meta
type Story = StoryObj<typeof meta>

/** La lista de citas, cada una con su botón rojo para cancelarla. */
export const Principal: Story = {}

/** Con el teclado: llega al botón de cancelar, abre la confirmación, la cancela y ve el aviso. */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const [firstCancel] = canvas.getAllByRole('button', { name: 'Cancelar cita' })

    await tabTo(firstCancel)
    await userEvent.keyboard('{Enter}')
    const dialog = (await canvas.findByRole('dialog')) as HTMLDialogElement
    const inDialog = within(dialog)
    await expect(dialog).toHaveAccessibleName('¿Cancelar la cita?')
    await waitFor(() => expectFocusVisible(inDialog.getByRole('button', { name: 'Cerrar' })))

    // Mantener la cita cierra el diálogo y devuelve el foco al botón que lo abrió.
    await tabTo(inDialog.getByRole('button', { name: 'Mantener cita' }))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(false))
    await expect(document.activeElement).toBe(firstCancel)

    // Ahora sí la cancela.
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(true))
    await tabTo(inDialog.getByRole('button', { name: 'Mantener cita' }))
    await tabTo(inDialog.getByRole('button', { name: 'Cancelar cita' }))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(false))

    await expect(await canvas.findByText('Cita cancelada')).toBeInTheDocument()
    await expect(canvas.getAllByRole('button', { name: 'Cancelar cita' })).toHaveLength(1)
  },
}
