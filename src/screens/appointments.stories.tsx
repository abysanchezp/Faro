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

/** La lista de citas, cada una con su botón para cancelarla. */
export const PorDefecto: Story = {}

/**
 * Prueba de teclado (regla 2 de docs/accesibilidad.md): Tab llega a «Cancelar cita», Enter abre
 * el diálogo de confirmación, Tab recorre sus botones y Enter en «Cancelar cita» cancela la cita.
 * Después, el foco pasa a la tarjeta de la cita, que ya aparece como cancelada.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const [firstCancel] = canvas.getAllByRole('button', { name: 'Cancelar cita' })

    await tabTo(firstCancel)
    await userEvent.keyboard('{Enter}')
    const dialog = (await canvas.findByRole('dialog')) as HTMLDialogElement
    await waitFor(() => expect(dialog.open).toBe(true))
    const inDialog = within(dialog)

    await expectFocusVisible(inDialog.getByRole('button', { name: 'Cerrar' }))
    await tabTo(inDialog.getByRole('button', { name: 'Mantener cita' }))
    await tabTo(inDialog.getByRole('button', { name: 'Cancelar cita' }))
    await userEvent.keyboard('{Enter}')

    await waitFor(() => expect(dialog.open).toBe(false))
    const card = canvas.getByRole('heading', { level: 2, name: 'Revisión ginecológica' }).closest('article') as HTMLElement
    await waitFor(() => expect(document.activeElement).toBe(card))
    await expect(within(card).getByText('Cancelada')).toBeInTheDocument()
    await expect(within(card).queryByRole('button', { name: 'Cancelar cita' })).toBeNull()
    await expect(canvas.getByRole('status')).toHaveTextContent('Cita cancelada')
  },
}
