import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { tabOut, tabTo } from '../stories/keyboard'
import ProfileScreen from './profile'

const meta = {
  title: 'Pantallas/Perfil',
  component: ProfileScreen,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ProfileScreen>

export default meta
type Story = StoryObj<typeof meta>

/** La pantalla tal como se abre, con el nombre y el correo de la persona. */
export const PorDefecto: Story = {
  name: 'Por defecto',
}

/**
 * Prueba de teclado (regla 2 de docs/accesibilidad.md): Tab recorre el nombre, el correo y
 * el botón de guardar, en el orden en que se leen, y cada uno muestra el anillo doble.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    await tabTo(canvas.getByLabelText('Nombre'))
    await tabTo(canvas.getByLabelText('Correo'))
    await tabTo(canvas.getByRole('button', { name: 'Guardar cambios' }))
    await tabOut()
  },
}

/**
 * Si el correo no es válido, el campo se marca y aparece el error al salir del campo o al
 * guardar. Al corregirlo, el error se quita y al guardar aparece el aviso de que se ha guardado.
 */
export const CorreoNoValido: Story = {
  name: 'Correo no válido',
  play: async ({ canvas }) => {
    const email = canvas.getByLabelText('Correo')
    const save = canvas.getByRole('button', { name: 'Guardar cambios' })

    await userEvent.clear(email)
    await userEvent.type(email, 'ana@correo')
    // Mientras se escribe, no aparece ningún error.
    await expect(email).not.toHaveAttribute('aria-invalid', 'true')
    // Al guardar, sí, con su mensaje.
    await userEvent.click(save)
    await expect(email).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByText('Escribe un correo con este formato: nombre@correo.com.')).toBeVisible()
    await expect(canvas.queryByText('Cambios guardados')).toBeNull()
    // Al corregirlo, el error se quita y se puede guardar.
    await userEvent.type(email, '.es')
    await expect(email).not.toHaveAttribute('aria-invalid', 'true')
    await userEvent.click(save)
    await expect(canvas.getByText('Cambios guardados')).toBeVisible()
  },
}
