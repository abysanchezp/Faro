import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { expectFocusVisible, tabTo } from '../stories/keyboard'
import AppointmentsScreen, { type Appointment } from './appointments'

const twoAppointments: Appointment[] = [
  { id: 1, name: 'Revisión ginecológica', date: 'Martes 12 de enero · 10:30', place: 'Centro de salud Delicias' },
  { id: 2, name: 'Densitometría ósea', date: 'Jueves 21 de enero · 9:00', place: 'Hospital Miguel Servet' },
]

const meta = {
  title: 'Pantallas/Citas',
  component: AppointmentsScreen,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof AppointmentsScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Principal: Story = {}

export const SinCitas: Story = {
  args: { initialAppointments: [] },
}

export const Teclado: Story = {
  args: { initialAppointments: twoAppointments },
  play: async ({ canvas }) => {
    const [first, second] = canvas.getAllByRole('button', { name: 'Cancelar cita' })

    // El foco recorre los botones de cancelar, uno por cita.
    await tabTo(first)
    await tabTo(second)

    // Se abre la confirmación; «Cancelar» la cierra sin borrar nada.
    await userEvent.keyboard('{Enter}')
    let dialog = (await canvas.findByRole('dialog')) as HTMLDialogElement
    let inDialog = within(dialog)
    await expect(dialog).toHaveAccessibleName('¿Cancelar esta cita?')
    await waitFor(() => expectFocusVisible(inDialog.getByRole('button', { name: 'Cerrar' })))
    await tabTo(inDialog.getByRole('button', { name: 'Cancelar' }))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(false))
    await expect(document.activeElement).toBe(second)
    await expect(canvas.getAllByRole('button', { name: 'Cancelar cita' })).toHaveLength(2)

    // Se vuelve a abrir y esta vez se confirma.
    await userEvent.keyboard('{Enter}')
    dialog = (await canvas.findByRole('dialog')) as HTMLDialogElement
    inDialog = within(dialog)
    await waitFor(() => expectFocusVisible(inDialog.getByRole('button', { name: 'Cerrar' })))
    await tabTo(inDialog.getByRole('button', { name: 'Cancelar' }))
    await tabTo(inDialog.getByRole('button', { name: 'Cancelar cita' }))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(false))

    // La cita desaparece, el foco pasa al título y el aviso lo cuenta.
    await expect(canvas.getAllByRole('button', { name: 'Cancelar cita' })).toHaveLength(1)
    await waitFor(() => expect(document.activeElement).toBe(canvas.getByRole('heading', { level: 1, name: 'Citas' })))
    const toast = canvas.getByRole('status')
    await expect(toast).toHaveTextContent('Cita cancelada')

    // El aviso se cierra con su botón.
    await tabTo(canvas.getByRole('button', { name: 'Cancelar cita' }))
    await tabTo(within(toast).getByRole('button', { name: 'Cerrar aviso' }))
    await userEvent.keyboard('{Enter}')
    await expect(canvas.queryByRole('status')).toBeNull()
  },
}
