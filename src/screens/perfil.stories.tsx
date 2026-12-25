import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { tabOut, tabTo } from '../stories/keyboard'
import Profile from './perfil'

const meta = {
  title: 'Pantallas/Perfil',
  component: Profile,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Profile>

export default meta
type Story = StoryObj<typeof meta>

/** La pantalla tal como se abre, con los datos de ejemplo. */
export const Pantalla: Story = {}

/** Con un correo sin arroba: al salir del campo aparece el error debajo, en rojo. */
export const ConError: Story = {
  name: 'Con error',
  play: async ({ canvas }) => {
    const email = canvas.getByLabelText('Correo')
    await userEvent.clear(email)
    await userEvent.type(email, 'marta.correo.com')
    await userEvent.click(canvas.getByLabelText('Nombre'))
    await expect(email).toHaveAttribute('aria-invalid', 'true')
    await expect(await canvas.findByText('Escribe un correo con este formato: nombre@correo.com.')).toBeVisible()
  },
}

/**
 * Recorre la pantalla con el teclado: los dos campos y el botón. Al enviar con un correo
 * no válido, el error aparece y el foco vuelve al campo Correo para corregirlo.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const name = canvas.getByLabelText('Nombre')
    const email = canvas.getByLabelText('Correo')
    const save = canvas.getByRole('button', { name: 'Guardar cambios' })

    await tabTo(name)
    await tabTo(email)
    await userEvent.clear(email)
    await userEvent.type(email, 'marta@')
    // Mientras se escribe no aparece el error.
    await expect(email).not.toHaveAttribute('aria-invalid')
    await tabTo(save)
    await userEvent.keyboard('{Enter}')
    await expect(email).toHaveFocus()
    await expect(email).toHaveAttribute('aria-invalid', 'true')

    // Al corregirlo, el error se quita.
    await userEvent.type(email, 'correo.com')
    await expect(email).not.toHaveAttribute('aria-invalid')
    await tabTo(save)
    await tabOut()
  },
}
