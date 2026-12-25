import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { tabTo } from '../stories/keyboard'
import Perfil from './perfil'

const meta = {
  title: 'Pantallas/Editar perfil',
  component: Perfil,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Perfil>

export default meta
type Story = StoryObj<typeof meta>

/** La pantalla tal como se abre, con el nombre y el correo de la persona. */
export const PorDefecto: Story = {
  name: 'Por defecto',
}

/** Con un correo sin el formato correcto: al guardar aparece el error debajo del campo y el foco va a él. */
export const CorreoNoValido: Story = {
  name: 'Correo no válido',
  play: async ({ canvas }) => {
    const correo = canvas.getByLabelText('Correo')
    await userEvent.clear(correo)
    await userEvent.type(correo, 'lucia@correo')
    await userEvent.click(canvas.getByRole('button', { name: 'Guardar cambios' }))

    await expect(correo).toHaveAttribute('aria-invalid', 'true')
    await expect(await canvas.findByText('Escribe un correo con el formato nombre@correo.com.')).toBeVisible()
    await expect(correo).toHaveFocus()
    await expect(canvas.queryByText('Perfil guardado')).not.toBeInTheDocument()

    // Al arreglarlo, el error desaparece mientras se escribe.
    await userEvent.type(correo, '.com')
    await expect(correo).not.toHaveAttribute('aria-invalid')
    await expect(canvas.queryByText('Escribe un correo con el formato nombre@correo.com.')).not.toBeInTheDocument()
  },
}

/** Con los datos correctos, al guardar aparece el aviso de que se ha guardado. */
export const Guardado: Story = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Guardar cambios' }))
    await expect(await canvas.findByText('Perfil guardado')).toBeVisible()
  },
}

/** Tab recorre el nombre, el correo y el botón de guardar; Enter guarda y el aviso se cierra con su botón. */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const nombre = canvas.getByLabelText('Nombre')
    const correo = canvas.getByLabelText('Correo')
    const guardar = canvas.getByRole('button', { name: 'Guardar cambios' })

    await tabTo(nombre)
    await tabTo(correo)
    // Al salir de un correo no válido aparece el error.
    await userEvent.clear(correo)
    await userEvent.keyboard('lucia')
    await tabTo(guardar)
    await expect(correo).toHaveAttribute('aria-invalid', 'true')

    // Se vuelve al correo, se arregla y se guarda con Enter.
    await userEvent.tab({ shift: true })
    await expect(correo).toHaveFocus()
    // Al llegar con Tab, el texto queda seleccionado: lo que se escribe lo sustituye.
    await userEvent.keyboard('lucia@correo.com')
    await expect(correo).toHaveValue('lucia@correo.com')
    await tabTo(guardar)
    await userEvent.keyboard('{Enter}')
    await expect(await canvas.findByText('Perfil guardado')).toBeVisible()

    const cerrar = canvas.getByRole('button', { name: /cerrar/i })
    await tabTo(cerrar)
    await userEvent.keyboard('{Enter}')
    await expect(canvas.queryByText('Perfil guardado')).not.toBeInTheDocument()
    await expect(document.activeElement).toBe(document.body)
    await tabTo(nombre)
  },
}
