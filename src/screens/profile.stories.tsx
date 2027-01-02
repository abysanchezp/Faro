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

/** Pantalla para editar el nombre y el correo. */
export const PorDefecto: Story = { name: 'Por defecto' }

/**
 * Un correo sin formato válido muestra su error al enviar. Al corregirlo se quita,
 * y al guardar aparece el aviso de que se ha guardado.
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
    await userEvent.click(save)
    await expect(email).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByText('Escribe un correo con este formato: nombre@correo.com.')).toBeVisible()
    await expect(canvas.queryByText('Perfil guardado')).toBeNull()

    // Al corregirlo, el error se quita y se puede guardar.
    await userEvent.type(email, '.com')
    await expect(email).not.toHaveAttribute('aria-invalid', 'true')
    await userEvent.click(save)
    await waitFor(() => expect(canvas.getByText('Perfil guardado')).toBeVisible())
  },
}

/** El nombre vacío también muestra su error, al salir del campo. */
export const NombreVacio: Story = {
  name: 'Nombre vacío',
  play: async ({ canvas }) => {
    const name = canvas.getByLabelText('Nombre')
    await userEvent.clear(name)
    await userEvent.tab()
    await expect(name).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByText('Escribe tu nombre.')).toBeVisible()
  },
}

/**
 * Prueba de teclado (regla 2 de docs/accesibilidad.md): Tab recorre los campos y el botón
 * en orden, con el anillo doble; Enter envía el formulario; el aviso se cierra con su botón.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const name = canvas.getByLabelText('Nombre')
    const email = canvas.getByLabelText('Correo')
    const save = canvas.getByRole('button', { name: 'Guardar cambios' })

    await tabTo(name)
    await tabTo(email)
    await userEvent.clear(email)
    await userEvent.keyboard('ana')
    await tabTo(save)
    await expect(email).toHaveAttribute('aria-invalid', 'true')
    await tabOut()

    // Se corrige el correo y se guarda con Enter.
    await userEvent.click(email)
    await userEvent.keyboard('@correo.com')
    await expect(email).not.toHaveAttribute('aria-invalid', 'true')
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(canvas.getByText('Perfil guardado')).toBeVisible())

    // El aviso se cierra con su botón, desde el teclado.
    await tabTo(save)
    const close = canvas.getByRole('button', { name: /cerrar/i })
    await tabTo(close)
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(canvas.queryByText('Perfil guardado')).toBeNull())
  },
}
