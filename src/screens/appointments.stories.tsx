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

export const Principal: Story = {}

/** Cancela la primera cita solo con el teclado: abre el diálogo, confirma y la cita desaparece. */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const [first, second] = canvas.getAllByRole('button', { name: 'Cancelar cita' })

    await tabTo(first)
    await tabTo(second)
    await userEvent.tab({ shift: true })
    await expectFocusVisible(first)
    await userEvent.keyboard('{Enter}')

    const dialog = (await canvas.findByRole('dialog')) as HTMLDialogElement
    const inDialog = within(dialog)
    await expect(dialog).toHaveAccessibleName('¿Cancelar la cita?')
    await waitFor(() => expectFocusVisible(inDialog.getByRole('button', { name: 'Cerrar' })))

    // «Mantener cita» cierra sin cancelar y el foco vuelve al botón.
    await tabTo(inDialog.getByRole('button', { name: 'Mantener cita' }))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(false))
    await expect(document.activeElement).toBe(first)
    await expect(canvas.getAllByRole('button', { name: 'Cancelar cita' })).toHaveLength(2)

    // Se vuelve a abrir y se confirma.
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
