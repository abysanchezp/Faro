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

/** La pantalla tal como se abre, con los datos actuales de la persona. */
export const Pantalla: Story = {}

/** Con un correo sin el formato correcto: al salir del campo aparece el error, junto al campo. */
export const CorreoNoValido: Story = {
  name: 'Correo no válido',
  play: async ({ canvas }) => {
    const email = canvas.getByLabelText('Correo')
    await userEvent.clear(email)
    await userEvent.type(email, 'ana@correo')
    // Mientras se escribe, no aparece ningún error.
    await expect(email).not.toHaveAttribute('aria-invalid', 'true')
    await userEvent.tab()
    await expect(email).toHaveAttribute('aria-invalid', 'true')
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Escribe un correo con este formato: nombre@correo.com.')
    // Al enviar con el error, no se guarda.
    await userEvent.click(canvas.getByRole('button', { name: 'Guardar' }))
    await expect(canvas.queryByText('Perfil guardado')).not.toBeInTheDocument()
    // Al corregirlo, el error se quita mientras se escribe.
    await userEvent.type(email, '.com')
    await expect(email).not.toHaveAttribute('aria-invalid', 'true')
  },
}

/** Con el correo vacío: al enviar, el error pide escribirlo. */
export const CorreoVacio: Story = {
  name: 'Correo vacío',
  play: async ({ canvas }) => {
    const email = canvas.getByLabelText('Correo')
    await userEvent.clear(email)
    await userEvent.click(canvas.getByRole('button', { name: 'Guardar' }))
    await expect(email).toHaveAttribute('aria-invalid', 'true')
    await expect(await canvas.findByRole('alert')).toHaveTextContent('Escribe tu correo.')
  },
}

/** Con los datos correctos: al guardar, un aviso lo confirma. */
export const Guardado: Story = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Guardar' }))
    await expect(await canvas.findByText('Perfil guardado')).toBeInTheDocument()
  },
}

/** Se recorre con Tab de arriba abajo, se guarda con Enter y se cierra el aviso con el teclado; el foco vuelve a Guardar. */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const name = canvas.getByLabelText('Nombre')
    const email = canvas.getByLabelText('Correo')
    const save = canvas.getByRole('button', { name: 'Guardar' })

    await tabTo(name)
    await tabTo(email)
    await tabTo(save)
    await userEvent.keyboard('{Enter}')
    await expect(await canvas.findByText('Perfil guardado')).toBeInTheDocument()

    // El botón de cerrar del aviso es lo siguiente; Enter lo cierra.
    const close = canvas.getByRole('button', { name: 'Cerrar aviso' })
    await tabTo(close)
    await userEvent.keyboard('{Enter}')
    await expect(canvas.queryByText('Perfil guardado')).not.toBeInTheDocument()
    // El foco vuelve a Guardar, que es lo último de la pantalla.
    await expect(document.activeElement).toBe(save)
    await tabOut()
  },
}
