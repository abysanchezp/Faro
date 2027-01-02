import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor } from 'storybook/test'
import { tabOut, tabTo } from '../stories/keyboard'
import ProfileScreen from './profile'

const meta = {
  title: 'Pantallas/Perfil',
  component: ProfileScreen,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ProfileScreen>

export default meta
type Story = StoryObj<typeof meta>

/** La pantalla tal como se abre, con los datos de ejemplo. */
export const Pantalla: Story = {}

/** Tab recorre el nombre, el correo y el botón de guardar, en el orden en que se leen. */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    await tabTo(canvas.getByLabelText('Nombre'))
    await tabTo(canvas.getByLabelText('Correo'))
    await tabTo(canvas.getByRole('button', { name: 'Guardar cambios' }))
    await tabOut()
  },
}

/**
 * Un correo no válido enseña el error al salir del campo y al guardar, y el foco vuelve al campo.
 * Al corregirlo, el error se quita mientras se escribe, y al guardar aparece el aviso.
 */
export const CorreoNoValido: Story = {
  name: 'Correo no válido',
  play: async ({ canvas }) => {
    const emailField = canvas.getByLabelText('Correo')
    const saveButton = canvas.getByRole('button', { name: 'Guardar cambios' })

    await userEvent.clear(emailField)
    await userEvent.type(emailField, 'carmen@correo')
    await expect(emailField).not.toHaveAttribute('aria-invalid')

    await userEvent.click(saveButton)
    await expect(emailField).toHaveAttribute('aria-invalid', 'true')
    await expect(emailField).toHaveFocus()
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Escribe un correo con este formato: nombre@correo.com.')

    await userEvent.type(emailField, '.com')
    await waitFor(() => expect(emailField).not.toHaveAttribute('aria-invalid'))

    await userEvent.click(saveButton)
    await expect(await canvas.findByText('Perfil guardado')).toBeVisible()
  },
}
