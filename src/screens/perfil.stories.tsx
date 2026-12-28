import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { tabOut, tabTo } from '../stories/keyboard'
import EditProfile from './perfil'

const meta = {
  title: 'Pantallas/Editar perfil',
  component: EditProfile,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof EditProfile>

export default meta
type Story = StoryObj<typeof meta>

/** La pantalla con los datos de ejemplo. */
export const PorDefecto: Story = {}

/**
 * Correo no válido: al enviar, el campo se marca como no válido y aparece un mensaje que dice
 * cómo arreglarlo. Al corregirlo, el error se quita y se guarda.
 */
export const CorreoNoValido: Story = {
  name: 'Correo no válido',
  args: { defaultEmail: 'ana@correo' },
  play: async ({ canvas }) => {
    const email = canvas.getByLabelText('Correo')
    const save = canvas.getByRole('button', { name: 'Guardar cambios' })

    await userEvent.click(save)
    await expect(email).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByRole('alert')).toHaveTextContent('Escribe un correo con este formato: nombre@correo.com.')

    await userEvent.type(email, '.es')
    await expect(email).not.toHaveAttribute('aria-invalid', 'true')
    await userEvent.click(save)
    await expect(canvas.getByText('Perfil guardado')).toBeInTheDocument()
  },
}

/**
 * Prueba de teclado (regla 2 de docs/accesibilidad.md): Tab recorre el nombre, el correo y el
 * botón en el orden de lectura, con el anillo doble; Enter envía el formulario, el aviso de
 * guardado se cierra con el teclado y el foco vuelve al botón de guardar.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const name = canvas.getByLabelText('Nombre')
    const email = canvas.getByLabelText('Correo')
    const save = canvas.getByRole('button', { name: 'Guardar cambios' })

    await tabTo(name)
    await tabTo(email)
    await tabTo(save)
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByText('Perfil guardado')).toBeInTheDocument()

    const close = canvas.getByRole('button', { name: 'Cerrar aviso' })
    await tabTo(close)
    await userEvent.keyboard('{Enter}')
    await expect(canvas.queryByText('Perfil guardado')).not.toBeInTheDocument()
    // Al cerrarse el aviso, el foco vuelve al botón de guardar.
    await expect(document.activeElement).toBe(save)
    await tabOut()
  },
}
