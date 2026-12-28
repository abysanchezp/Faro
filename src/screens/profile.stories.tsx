import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, waitFor } from 'storybook/test'
import { tabTo } from '../stories/keyboard'
import Profile from './profile'

const meta = {
  title: 'Pantallas/Editar perfil',
  component: Profile,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Profile>

export default meta
type Story = StoryObj<typeof meta>

/** La pantalla con los datos de ejemplo. */
export const PorDefecto: Story = {
  name: 'Por defecto',
}

/**
 * Un correo sin el formato nombre@correo.com: al enviar, el campo se marca como no válido,
 * aparece el mensaje que explica cómo arreglarlo y el foco va al campo.
 */
export const CorreoNoValido: Story = {
  name: 'Correo no válido',
  args: { defaultEmail: 'lucia@correo' },
  play: async ({ canvas }) => {
    const email = canvas.getByLabelText('Correo')
    await userEvent.click(canvas.getByRole('button', { name: 'Guardar cambios' }))
    await expect(email).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByText('Escribe un correo con este formato: nombre@correo.com.')).toBeVisible()
    await expect(document.activeElement).toBe(email)
    await expect(canvas.queryByText('Perfil guardado')).toBeNull()

    // Al corregirlo, el error se quita en cuanto el valor es válido.
    await userEvent.type(email, '.es')
    await expect(email).not.toHaveAttribute('aria-invalid', 'true')
  },
}

/** Al guardar con los datos bien escritos, un aviso confirma que se ha guardado. */
export const Guardado: Story = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Guardar cambios' }))
    await waitFor(() => expect(canvas.getByText('Perfil guardado')).toBeVisible())
  },
}

/**
 * Prueba de teclado (regla 2 de docs/accesibilidad.md): Tab recorre el nombre, el correo y
 * el botón en orden, con el foco visible; el error aparece al salir del campo; Enter envía
 * el formulario y Tab llega al botón de cerrar del aviso.
 */
export const Teclado: Story = {
  args: { defaultName: 'Lucía', defaultEmail: '' },
  play: async ({ canvas }) => {
    const name = canvas.getByLabelText('Nombre')
    const email = canvas.getByLabelText('Correo')
    const save = canvas.getByRole('button', { name: 'Guardar cambios' })

    await tabTo(name)
    await tabTo(email)
    await userEvent.keyboard('lucia@correo')
    // Mientras se escribe, no aparece ningún error; al salir del campo, sí.
    await expect(email).not.toHaveAttribute('aria-invalid', 'true')
    await tabTo(save)
    await expect(email).toHaveAttribute('aria-invalid', 'true')

    // Se corrige con el teclado y se envía con Enter.
    await userEvent.click(email)
    await userEvent.keyboard('.es')
    await expect(email).not.toHaveAttribute('aria-invalid', 'true')
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(canvas.getByText('Perfil guardado')).toBeVisible())

    await tabTo(save)
    await tabTo(canvas.getByRole('button', { name: /cerrar/i }))
    await userEvent.keyboard('{Enter}')
    await expect(canvas.queryByText('Perfil guardado')).toBeNull()
  },
}
