import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { tabOut, tabTo } from '../stories/keyboard'
import ProfileScreen from './perfil'

const meta = {
  title: 'Pantallas/Editar perfil',
  component: ProfileScreen,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ProfileScreen>

export default meta
type Story = StoryObj<typeof meta>

/** La pantalla tal como se abre, con el nombre y el correo de la persona. */
export const PorDefecto: Story = {
  name: 'Por defecto',
}

/** Un correo sin dominio: al salir del campo aparece el error, y desaparece al corregirlo. */
export const CorreoNoValido: Story = {
  name: 'Correo no válido',
  play: async ({ canvas }) => {
    const email = canvas.getByLabelText('Correo electrónico')
    await userEvent.clear(email)
    await userEvent.type(email, 'carmen@correo')
    await userEvent.tab()
    await expect(email).toHaveAttribute('aria-invalid', 'true')
    await expect(await canvas.findByText(/El correo no es válido/)).toBeVisible()

    await userEvent.type(email, '.com')
    await expect(email).not.toHaveAttribute('aria-invalid')
  },
}

/** Al pulsar Guardar con el correo mal, el foco vuelve al campo con el error. */
export const GuardarConError: Story = {
  name: 'Guardar con error',
  play: async ({ canvas }) => {
    const email = canvas.getByLabelText('Correo electrónico')
    await userEvent.clear(email)
    await userEvent.type(email, 'carmen')
    await userEvent.click(canvas.getByRole('button', { name: 'Guardar' }))
    await expect(email).toHaveFocus()
    await expect(email).toHaveAttribute('aria-invalid', 'true')
  },
}

/** Con el teclado se recorren los dos campos y el botón, y se guarda con Enter. */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const name = canvas.getByLabelText('Nombre')
    const email = canvas.getByLabelText('Correo electrónico')
    const save = canvas.getByRole('button', { name: 'Guardar' })

    await tabTo(name)
    await tabTo(email)
    await tabTo(save)
    await userEvent.keyboard('{Enter}')
    await expect(await canvas.findByRole('status', {}, { timeout: 3000 })).toHaveTextContent('Perfil guardado')

    // El aviso tiene su botón de cerrar, y después no queda nada más.
    await tabTo(canvas.getByRole('button', { name: /Cerrar/ }))
    await tabOut()
  },
}
