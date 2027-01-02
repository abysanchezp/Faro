import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { tabOut, tabTo } from '../stories/keyboard'
import ProfileScreen from './profile'

const meta = {
  title: 'Pantallas/Perfil',
  component: ProfileScreen,
} satisfies Meta<typeof ProfileScreen>

export default meta
type Story = StoryObj<typeof meta>

/** La pantalla para editar el nombre y el correo. */
export const PorDefecto: Story = {}

/** Con un correo no válido, al guardar aparece el error debajo del campo. */
export const CorreoNoValido: Story = {
  name: 'Correo no válido',
  play: async ({ canvas }) => {
    const emailField = canvas.getByLabelText('Correo')
    await userEvent.clear(emailField)
    await userEvent.type(emailField, 'carmen@correo')
    await userEvent.click(canvas.getByRole('button', { name: 'Guardar cambios' }))
    await expect(emailField).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByText('Escribe un correo con este formato: nombre@correo.com.')).toBeVisible()
  },
}

/** Todo se usa con el teclado: los dos campos, el botón de guardar y el botón de cerrar el aviso. */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const nameField = canvas.getByLabelText('Nombre')
    const emailField = canvas.getByLabelText('Correo')
    const saveButton = canvas.getByRole('button', { name: 'Guardar cambios' })

    await tabTo(nameField)
    await tabTo(emailField)
    await userEvent.clear(emailField)
    await userEvent.keyboard('carmen')
    // Al salir del campo aparece el error.
    await tabTo(saveButton)
    await expect(emailField).toHaveAttribute('aria-invalid', 'true')

    // Se corrige el correo y se guarda con Enter.
    await userEvent.click(emailField)
    await userEvent.keyboard('@correo.com')
    await expect(emailField).not.toHaveAttribute('aria-invalid', 'true')
    await tabTo(saveButton)
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByText('Perfil guardado')).toBeVisible()
    await tabTo(canvas.getByRole('button', { name: 'Cerrar aviso' }))
    await tabOut()
  },
}
