import { IconMail, IconScale } from '@tabler/icons-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, userEvent } from 'storybook/test'
import { tabOut, tabTo } from '../stories/keyboard'
import { Button, Input } from '@/components'
import { iconControl } from '../stories/icons'

const meta = {
  title: 'Componentes/Input',
  component: Input,
  args: { label: 'Nombre', placeholder: 'Escribe tu nombre' },
  argTypes: { iconStart: { ...iconControl, description: 'Icono delante del texto, dentro del campo.' } },
  decorators: [(Story) => <div className="max-w-size-container-sm"><Story /></div>],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

/** Campo por defecto. Prueba a cambiar sus opciones en el panel de controles. */
export const PorDefecto: Story = {}

export const ConAyuda: Story = {
  name: 'Con ayuda',
  args: { label: 'Correo', type: 'email', placeholder: 'nombre@correo.com', hint: 'No lo compartiremos con nadie.' },
}

export const ConIcono: Story = {
  name: 'Con icono',
  args: { label: 'Correo', type: 'email', placeholder: 'nombre@correo.com', iconStart: IconMail },
}

export const Tamanos: Story = {
  name: 'Tamaños',
  render: (args) => (
    <div className="flex flex-col gap-space-lg">
      <Input {...args} size="sm" label="Pequeño" />
      <Input {...args} size="md" label="Mediano" />
      <Input {...args} size="lg" label="Grande" />
    </div>
  ),
}

export const Estados: Story = {
  render: (args) => (
    <div className="flex flex-col gap-space-lg">
      <Input {...args} label="Normal" />
      <Input {...args} label="Con error" type="number" iconStart={IconScale} defaultValue="0" invalid errorMessage="Escribe un peso mayor que 0." />
      <Input {...args} label="No válido, sin mensaje" defaultValue="Ana" invalid hint="Solo letras y espacios." />
      <Input {...args} label="Desactivado" disabled defaultValue="No se puede editar" />
    </div>
  ),
}

/**
 * Prueba de teclado (regla 2 de docs/accesibilidad.md): Tab recorre los campos en orden
 * y cada uno muestra el anillo doble; se puede escribir; el campo desactivado se salta.
 */
export const Teclado: Story = {
  render: (args) => (
    <div className="flex flex-col gap-space-lg">
      <Input {...args} label="Nombre" />
      <Input {...args} label="Correo" type="email" iconStart={IconMail} placeholder="nombre@correo.com" />
      <Input {...args} label="Desactivado" disabled defaultValue="No se puede editar" />
      <Button>Enviar</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    const nameField = canvas.getByLabelText('Nombre')
    const emailField = canvas.getByLabelText('Correo')

    await tabTo(nameField)
    await userEvent.keyboard('Ana')
    await expect(nameField).toHaveValue('Ana')
    await tabTo(emailField)
    // El campo desactivado se salta y el foco pasa al botón.
    await tabTo(canvas.getByRole('button', { name: 'Enviar' }))
    await tabOut()
  },
}

/** Comprueba el formato del correo. Devuelve el mensaje de error, o undefined si es válido. */
function emailError(value: string) {
  if (!value.trim()) return 'Escribe tu correo.'
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? undefined : 'Escribe un correo con este formato: nombre@correo.com.'
}

/**
 * Cómo se valida un campo (guidelines de contracts/input.json): el error aparece al salir
 * del campo o al enviar. Después, mientras la persona escribe, el error solo puede quitarse
 * (cuando ya lo ha corregido), nunca aparecer: el valor no se vuelve a comprobar con cada
 * tecla para enseñar un error nuevo.
 */
export const Validacion: Story = {
  name: 'Validación',
  render: function EmailForm() {
    const [email, setEmail] = useState('')
    const [error, setError] = useState<string>()
    return (
      <form
        noValidate
        className="flex flex-col gap-space-lg"
        onSubmit={(event) => {
          event.preventDefault()
          setError(emailError(email))
        }}
      >
        <Input
          label="Correo"
          type="email"
          autoComplete="email"
          placeholder="nombre@correo.com"
          value={email}
          onChange={(event) => {
            const value = event.target.value
            setEmail(value)
            // Al escribir, el error solo se quita: nunca aparece uno nuevo.
            if (error && !emailError(value)) setError(undefined)
          }}
          // Al salir del campo se comprueba, si ya hay algo escrito.
          onBlur={() => {
            if (email) setError(emailError(email))
          }}
          invalid={Boolean(error)}
          errorMessage={error}
        />
        <Button type="submit">Guardar</Button>
      </form>
    )
  },
  play: async ({ canvas }) => {
    const email = canvas.getByLabelText('Correo')
    const save = canvas.getByRole('button', { name: 'Guardar' })

    // Mientras se escribe, no aparece ningún error.
    await userEvent.type(email, 'ana@correo')
    await expect(email).not.toHaveAttribute('aria-invalid', 'true')
    // Al salir del campo, sí.
    await userEvent.tab()
    await expect(email).toHaveAttribute('aria-invalid', 'true')
    // Al corregirlo, el error se quita en cuanto el valor es válido.
    await userEvent.type(email, '.es')
    await expect(email).not.toHaveAttribute('aria-invalid', 'true')
    // Al borrar algo, el valor vuelve a no ser válido, pero el error no aparece mientras se escribe.
    await userEvent.type(email, '{backspace}{backspace}{backspace}')
    await expect(email).not.toHaveAttribute('aria-invalid', 'true')
    // Al enviar, se comprueba y aparece.
    await userEvent.click(save)
    await expect(email).toHaveAttribute('aria-invalid', 'true')
  },
}
