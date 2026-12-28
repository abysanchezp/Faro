import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { tabOut, tabTo } from '../stories/keyboard'
import Profile from './profile'

const meta = {
  title: 'Pantallas/Editar perfil',
  component: Profile,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Profile>

export default meta
type Story = StoryObj<typeof meta>

/** La pantalla con los datos de ejemplo. */
export const PorDefecto: Story = {}

/** Un correo sin el formato correcto enseña su error al salir del campo. */
export const CorreoNoValido: Story = {
  name: 'Correo no válido',
  args: { defaultEmail: 'lucia@correo' },
  play: async ({ canvas }) => {
    const emailField = canvas.getByLabelText('Correo')
    await userEvent.click(emailField)
    await userEvent.tab()
    await expect(emailField).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByRole('alert')).toHaveTextContent('Escribe un correo con este formato: nombre@correo.com.')
  },
}

/** Con el teclado: se llega a los dos campos y al botón, y al guardar sin errores aparece el aviso. */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const nameField = canvas.getByLabelText('Nombre')
    const emailField = canvas.getByLabelText('Correo')
    const saveButton = canvas.getByRole('button', { name: 'Guardar cambios' })

    await tabTo(nameField)
    await tabTo(emailField)
    await userEvent.clear(emailField)
    await userEvent.keyboard('lucia@correo')
    await tabTo(saveButton)
    await expect(emailField).toHaveAttribute('aria-invalid', 'true')

    // Se corrige el correo: el error se quita al escribir.
    await userEvent.click(emailField)
    await userEvent.keyboard('.com')
    await expect(emailField).not.toHaveAttribute('aria-invalid')

    await userEvent.click(saveButton)
    await expect(canvas.getByRole('status')).toHaveTextContent('Perfil guardado')
    // Desde el botón, Tab llega al botón de cerrar el aviso y después sale de la pantalla.
    await tabTo(canvas.getByRole('button', { name: 'Cerrar aviso' }))
    await tabOut()
  },
}
