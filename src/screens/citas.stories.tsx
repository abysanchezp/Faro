import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { expectFocusVisible, tabTo } from '../stories/keyboard'
import Citas from './citas'

const meta = {
  title: 'Pantallas/Citas',
  component: Citas,
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, height: '40rem' } } },
} satisfies Meta<typeof Citas>

export default meta
type Story = StoryObj<typeof meta>

export const PorDefecto: Story = {}

/** Cancelar una cita solo con el teclado: abrir el diálogo, confirmar y cerrar el aviso. */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const [firstCancel] = canvas.getAllByRole('button', { name: 'Cancelar cita' })

    await tabTo(firstCancel)
    await userEvent.keyboard('{Enter}')
    const dialog = (await canvas.findByRole('dialog')) as HTMLDialogElement
    const inDialog = within(dialog)
    await expect(dialog).toHaveAccessibleName('¿Cancelar esta cita?')
    await waitFor(() => expectFocusVisible(inDialog.getByRole('button', { name: 'Cerrar' })))

    // Mantener la cita cierra el diálogo y devuelve el foco al botón que lo abrió.
    await tabTo(inDialog.getByRole('button', { name: 'Mantener cita' }))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(false))
    await expect(document.activeElement).toBe(firstCancel)

    // Ahora sí se cancela.
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(true))
    await waitFor(() => expectFocusVisible(inDialog.getByRole('button', { name: 'Cerrar' })))
    await tabTo(inDialog.getByRole('button', { name: 'Mantener cita' }))
    await tabTo(inDialog.getByRole('button', { name: 'Cancelar cita' }))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(false))

    await expect(await canvas.findByText('Cancelada')).toBeVisible()
    await expect(canvas.getAllByRole('button', { name: 'Cancelar cita' })).toHaveLength(1)
    await waitFor(() => expect(document.activeElement).toBe(canvas.getByRole('heading', { level: 1, name: 'Mis citas' })))

    // El aviso se cierra con su botón.
    await tabTo(canvas.getByRole('button', { name: 'Cerrar aviso' }))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(canvas.queryByText('Cita cancelada')).toBeNull())
  },
}
