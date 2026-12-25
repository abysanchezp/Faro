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

/** La pantalla con el nombre y el correo de la persona. */
export const PorDefecto: Story = {}

/** Al guardar un correo que no es válido, el campo se pone en rojo y explica cómo escribirlo. */
export const CorreoNoValido: Story = {
  args: { defaultEmail: 'marta@correo' },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Guardar cambios' }))
    const email = canvas.getByLabelText('Correo electrónico')
    await expect(email).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByRole('alert')).toHaveTextContent('Este correo no es válido')
    await expect(email).toHaveFocus()
  },
}

/** Se recorre con Tab; con un correo mal escrito, el foco vuelve al campo, y al corregirlo se guarda. */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const name = canvas.getByLabelText('Nombre')
    const email = canvas.getByLabelText('Correo electrónico')
    const save = canvas.getByRole('button', { name: 'Guardar cambios' })

    await tabTo(name)
    await tabTo(email)
    await userEvent.clear(email)
    await userEvent.keyboard('marta@')
    await tabTo(save)
    await userEvent.keyboard('{Enter}')

    // El error se anuncia y el foco vuelve al correo para corregirlo.
    await expect(canvas.getByRole('alert')).toHaveTextContent('Este correo no es válido')
    await expect(email).toHaveFocus()

    await userEvent.keyboard('correo.com')
    await expect(email).not.toHaveAttribute('aria-invalid')
    await tabTo(save)
    await userEvent.keyboard('{Enter}')

    await expect(canvas.getByRole('status')).toHaveTextContent('Perfil guardado')
    await tabTo(canvas.getByRole('button', { name: /cerrar/i }))
    await tabOut()
  },
}
