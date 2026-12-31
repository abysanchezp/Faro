import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { expectFocusVisible, expectMinTargetSize, tabTo } from '../stories/keyboard'
import AppointmentsScreen from './appointments'

const meta = {
  title: 'Pantallas/Citas',
  component: AppointmentsScreen,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof AppointmentsScreen>

export default meta
type Story = StoryObj<typeof meta>

/** Las próximas citas, cada una con su botón para cancelarla. */
export const PorDefecto: Story = {}

/** Cancelar una cita solo con el teclado: abrir la confirmación, cancelar y ver el aviso. */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const [firstCancel] = canvas.getAllByRole('button', { name: 'Cancelar cita' })
    await expectMinTargetSize(firstCancel)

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
    await waitFor(() => expect(document.activeElement).toBe(firstCancel))
    await expect(canvas.getAllByRole('button', { name: 'Cancelar cita' })).toHaveLength(3)

    // Cancelar de verdad: la cita desaparece y aparece el aviso.
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(true))
    await tabTo(inDialog.getByRole('button', { name: 'Mantener cita' }))
    await tabTo(inDialog.getByRole('button', { name: 'Cancelar cita' }))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(false))
    await expect(await canvas.findByRole('status')).toHaveTextContent('Cita cancelada')
    await expect(canvas.queryByRole('heading', { name: 'Revisión ginecológica' })).toBeNull()
  },
}
