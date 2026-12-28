import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { expectFocusVisible, tabTo } from '../stories/keyboard'
import Appointments from './citas'

const meta = {
  title: 'Pantallas/Citas',
  component: Appointments,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Appointments>

export default meta
type Story = StoryObj<typeof meta>

/** La pantalla con dos citas, cada una con su botón para cancelarla. */
export const Citas: Story = {}

/**
 * Teclado: se llega con Tab al botón «Cancelar cita», se abre el diálogo con Enter,
 * «Mantener cita» lo cierra sin cambiar nada y el foco vuelve al botón; después se cancela de verdad.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const [firstCancel] = canvas.getAllByRole('button', { name: 'Cancelar cita' })

    await tabTo(firstCancel)
    await userEvent.keyboard('{Enter}')
    const dialog = (await canvas.findByRole('dialog')) as HTMLDialogElement
    const inDialog = within(dialog)
    await expect(dialog).toHaveAccessibleName('¿Cancelar la cita?')
    await waitFor(() => expectFocusVisible(inDialog.getByRole('button', { name: 'Cerrar' })))

    // Mantener la cita: el diálogo se cierra, la cita sigue y el foco vuelve al botón.
    await tabTo(inDialog.getByRole('button', { name: 'Mantener cita' }))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(false))
    await expect(document.activeElement).toBe(firstCancel)
    await expect(canvas.getAllByRole('button', { name: 'Cancelar cita' })).toHaveLength(2)

    // Cancelar la cita: se quita de la lista y aparece el aviso.
    await userEvent.keyboard('{Enter}')
    const reopened = (await canvas.findByRole('dialog')) as HTMLDialogElement
    const inReopened = within(reopened)
    await waitFor(() => expectFocusVisible(inReopened.getByRole('button', { name: 'Cerrar' })))
    await tabTo(inReopened.getByRole('button', { name: 'Mantener cita' }))
    await tabTo(inReopened.getByRole('button', { name: 'Cancelar cita' }))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(canvas.getAllByRole('button', { name: 'Cancelar cita' })).toHaveLength(1))
    await expect(await canvas.findByText('Cita cancelada')).toBeVisible()
  },
}
