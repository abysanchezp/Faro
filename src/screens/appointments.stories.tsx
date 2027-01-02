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

/** La lista de próximas citas, cada una con su botón para cancelarla. */
export const PorDefecto: Story = {}

/**
 * Se cancela una cita solo con el teclado: Tab llega al botón, Enter abre el diálogo de confirmación,
 * Cerrar lo cierra sin cancelar y devuelve el foco, y «Cancelar cita» en el diálogo la quita de la lista.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const [first] = canvas.getAllByRole('button', { name: 'Cancelar cita' })

    await tabTo(first)
    await userEvent.keyboard('{Enter}')
    let dialog = (await canvas.findByRole('dialog')) as HTMLDialogElement
    await expect(dialog).toHaveAccessibleName('¿Cancelar la cita?')
    await waitFor(() => expectFocusVisible(within(dialog).getByRole('button', { name: 'Cerrar' })))

    // El botón Cerrar (con el foco al abrirse) cierra sin cancelar y el foco vuelve al botón que abrió el diálogo.
    // Esc no se puede pulsar desde la prueba: el navegador solo hace caso a una tecla de verdad.
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(false))
    await expect(document.activeElement).toBe(first)
    await expect(canvas.getAllByRole('heading', { level: 2 })).toHaveLength(2)

    // Ahora sí se cancela.
    await userEvent.keyboard('{Enter}')
    dialog = (await canvas.findByRole('dialog')) as HTMLDialogElement
    const inDialog = within(dialog)
    await waitFor(() => expectFocusVisible(inDialog.getByRole('button', { name: 'Cerrar' })))
    await tabTo(inDialog.getByRole('button', { name: 'Mantener cita' }))
    await tabTo(inDialog.getByRole('button', { name: 'Cancelar cita' }))
    await userEvent.keyboard('{Enter}')

    await waitFor(() => expect(dialog.open).toBe(false))
    await expect(await canvas.findByRole('status')).toHaveTextContent('Cita cancelada')
    await expect(canvas.getAllByRole('heading', { level: 2 })).toHaveLength(1)
  },
}
