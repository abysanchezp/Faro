import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { tabOut, tabTo } from '../stories/keyboard'
import Perfil from './perfil'

const meta = {
  title: 'Pantallas/Editar perfil',
  component: Perfil,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Perfil>

export default meta
type Story = StoryObj<typeof meta>

const errorEmail = 'Escribe un correo con @ y un punto, por ejemplo nombre@correo.com.'

/** La pantalla tal como se abre, con el nombre y el correo de la persona. */
export const PorDefecto: Story = {
  name: 'Por defecto',
}

/** Con un correo sin punto: al guardar aparece el error debajo del campo y el foco vuelve a él. */
export const ConError: Story = {
  name: 'Con error',
  play: async ({ canvas }) => {
    const correo = canvas.getByLabelText('Correo')
    await userEvent.clear(correo)
    await userEvent.type(correo, 'marta@correo')
    await userEvent.click(canvas.getByRole('button', { name: 'Guardar cambios' }))
    await expect(canvas.getByRole('alert')).toHaveTextContent(errorEmail)
    await expect(correo).toHaveAttribute('aria-invalid', 'true')
    await expect(correo).toHaveAccessibleDescription(errorEmail)
    await expect(correo).toHaveFocus()
  },
}

/** Guardado: con los datos bien escritos aparece el aviso de que el perfil está guardado. */
export const Guardado: Story = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Guardar cambios' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('Perfil guardado')
  },
}

/**
 * Todo con el teclado: se recorren los dos campos y el botón, el error aparece al salir
 * del correo, Enter guarda y lleva el foco al error, y al corregirlo se guarda.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const nombre = canvas.getByLabelText('Nombre')
    const correo = canvas.getByLabelText('Correo')
    const guardar = canvas.getByRole('button', { name: 'Guardar cambios' })

    await tabTo(nombre)
    await tabTo(correo)
    await userEvent.clear(correo)
    await userEvent.keyboard('marta@correo')
    // Mientras se escribe no hay error; aparece al salir del campo.
    await expect(canvas.queryByRole('alert')).toBeNull()
    await tabTo(guardar)
    await expect(canvas.getByRole('alert')).toHaveTextContent(errorEmail)

    // Enter guarda: como el correo no es válido, el foco vuelve al campo.
    await userEvent.keyboard('{Enter}')
    await expect(correo).toHaveFocus()

    // Al corregirlo, el error se quita y ya se puede guardar.
    await userEvent.keyboard('.com')
    await expect(canvas.queryByRole('alert')).toBeNull()
    await tabTo(guardar)
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('status')).toHaveTextContent('Perfil guardado')

    await tabTo(canvas.getByRole('button', { name: 'Cerrar aviso' }))
    await tabOut()
  },
}
