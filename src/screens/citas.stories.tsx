import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { expectFocusVisible, tabTo } from '../stories/keyboard'
import Citas from './citas'

const meta = {
  title: 'Pantallas/Citas',
  component: Citas,
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, height: '48rem' } } },
} satisfies Meta<typeof Citas>

export default meta
type Story = StoryObj<typeof meta>

/** La lista de próximas citas, cada una con su botón para cancelarla. */
export const PorDefecto: Story = {}

/**
 * Con el teclado: Tab llega al botón «Cancelar cita» de la primera cita, Enter abre el diálogo,
 * «Mantener cita» lo cierra sin cambiar nada y «Cancelar cita» confirma la cancelación.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const [first] = canvas.getAllByRole('button', { name: 'Cancelar cita' })

    // Primero se mantiene la cita: el diálogo se cierra y el foco vuelve al botón.
    await tabTo(first)
    await userEvent.keyboard('{Enter}')
    let dialog = (await canvas.findByRole('dialog')) as HTMLDialogElement
    await expect(dialog).toHaveAccessibleName('¿Cancelar la cita?')
    await waitFor(() => expectFocusVisible(within(dialog).getByRole('button', { name: 'Cerrar' })))
    await tabTo(within(dialog).getByRole('button', { name: 'Mantener cita' }))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(false))
    await expect(document.activeElement).toBe(first)

    // Después se cancela: aparece el aviso y la cita queda marcada como cancelada.
    await userEvent.keyboard('{Enter}')
    dialog = (await canvas.findByRole('dialog')) as HTMLDialogElement
    await waitFor(() => expectFocusVisible(within(dialog).getByRole('button', { name: 'Cerrar' })))
    await tabTo(within(dialog).getByRole('button', { name: 'Mantener cita' }))
    await tabTo(within(dialog).getByRole('button', { name: 'Cancelar cita' }))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(dialog.open).toBe(false))

    await expect(await canvas.findByRole('status')).toHaveTextContent('Cita cancelada')
    await expect(canvas.getByText('Cancelada')).toBeInTheDocument()
    await expect(canvas.getAllByRole('button', { name: 'Cancelar cita' })).toHaveLength(2)
  },
}
