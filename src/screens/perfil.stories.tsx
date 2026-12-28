import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { tabOut, tabTo } from '../stories/keyboard'
import { Profile } from './perfil'

const meta = {
  title: 'Pantallas/Editar perfil',
  component: Profile,
} satisfies Meta<typeof Profile>

export default meta
type Story = StoryObj<typeof meta>

/** La pantalla con los datos de la persona ya rellenos. */
export const PorDefecto: Story = {}

/** Si el correo no tiene el formato correcto, al guardar aparece el error debajo del campo. */
export const CorreoNoValido: Story = {
  name: 'Correo no válido',
  args: { defaultEmail: 'carmen@correo' },
  play: async ({ canvas }) => {
    const email = canvas.getByLabelText('Correo')
    await userEvent.click(canvas.getByRole('button', { name: 'Guardar cambios' }))
    await expect(email).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByText('Escribe un correo con este formato: nombre@correo.com.')).toBeVisible()
    await expect(canvas.queryByText('Perfil guardado')).toBeNull()
  },
}

/**
 * Validación del correo: mientras se escribe no aparece ningún error; al salir del campo, sí;
 * al corregirlo, se quita; y con los datos bien, al guardar aparece el aviso.
 */
export const Validacion: Story = {
  name: 'Validación',
  play: async ({ canvas }) => {
    const email = canvas.getByLabelText('Correo')

    await userEvent.clear(email)
    await userEvent.type(email, 'carmen@correo')
    await expect(email).not.toHaveAttribute('aria-invalid', 'true')
    await userEvent.tab()
    await expect(email).toHaveAttribute('aria-invalid', 'true')
    await userEvent.type(email, '.es')
    await expect(email).not.toHaveAttribute('aria-invalid', 'true')

    await userEvent.click(canvas.getByRole('button', { name: 'Guardar cambios' }))
    await expect(canvas.getByText('Perfil guardado')).toBeVisible()
  },
}

/** Si el nombre se queda vacío, al guardar se pide que se escriba. */
export const NombreVacio: Story = {
  name: 'Nombre vacío',
  args: { defaultName: '' },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Guardar cambios' }))
    await expect(canvas.getByLabelText('Nombre')).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByText('Escribe tu nombre.')).toBeVisible()
  },
}

/**
 * Prueba de teclado (regla 2 de docs/accesibilidad.md): Tab recorre el nombre, el correo y el
 * botón, cada uno con el anillo de foco; Enter envía el formulario, el aviso se cierra con su botón
 * y el foco vuelve a Guardar.
 */
export const Teclado: Story = {
  play: async ({ canvas }) => {
    const save = canvas.getByRole('button', { name: 'Guardar cambios' })

    await tabTo(canvas.getByLabelText('Nombre'))
    await tabTo(canvas.getByLabelText('Correo'))
    await tabTo(save)
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByText('Perfil guardado')).toBeVisible()

    const close = canvas.getByRole('button', { name: /cerrar/i })
    await tabTo(close)
    await userEvent.keyboard('{Enter}')
    await expect(canvas.queryByText('Perfil guardado')).toBeNull()
    // Al cerrar el aviso, el foco vuelve al botón Guardar.
    await expect(document.activeElement).toBe(save)
    await tabOut()
  },
}
