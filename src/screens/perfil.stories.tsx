import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { tabOut, tabTo } from '../stories/keyboard'
import Profile from './perfil'

const meta = {
  title: 'Pantallas/Editar perfil',
  component: Profile,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Profile>

export default meta
type Story = StoryObj<typeof meta>

/** La pantalla tal y como se abre, con los datos de ejemplo. */
export const PorDefecto: Story = {
  name: 'Por defecto',
}

/** Un correo sin @: al salir del campo aparece el error debajo, con su icono y su texto. */
export const ConError: Story = {
  name: 'Con error',
  play: async ({ canvas }) => {
    const emailField = canvas.getByLabelText('Correo')
    await userEvent.clear(emailField)
    await userEvent.type(emailField, 'marta.correo.com')
    await userEvent.tab()
    await expect(emailField).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByRole('alert')).toHaveTextContent('Escribe un correo con @, como nombre@correo.com.')
  },
}

/** Con un correo válido, Guardar cambios enseña el aviso de que se ha guardado. */
export const Guardado: Story = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Guardar cambios' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('Perfil guardado')
  },
}

/**
 * Prueba de teclado (regla 2 de docs/accesibilidad.md): Tab recorre el nombre, el correo y
 * el botón en orden de lectura, con el anillo de foco visible. Enviar con un correo mal
 * escrito enseña el error y lleva el foco al correo; al corregirlo, el error se quita.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const nameField = canvas.getByLabelText('Nombre')
    const emailField = canvas.getByLabelText('Correo')
    const saveButton = canvas.getByRole('button', { name: 'Guardar cambios' })

    await tabTo(nameField)
    await tabTo(emailField)
    await userEvent.clear(emailField)
    await userEvent.keyboard('marta@correo')
    await tabTo(saveButton)
    // Al salir del campo, el correo sin punto ya enseña el error.
    await expect(emailField).toHaveAttribute('aria-invalid', 'true')

    // Enter envía el formulario: sigue sin ser válido, así que el foco vuelve al correo.
    await userEvent.keyboard('{Enter}')
    await expect(document.activeElement).toBe(emailField)
    await userEvent.keyboard('.com')
    await expect(emailField).not.toHaveAttribute('aria-invalid')
    await expect(canvas.queryByRole('alert')).toBeNull()

    await tabTo(saveButton)
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('status')).toHaveTextContent('Perfil guardado')
    // El botón para cerrar el aviso también se alcanza con Tab.
    await tabTo(canvas.getByRole('button', { name: /cerrar/i }))
    await tabOut()
  },
}
