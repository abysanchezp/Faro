import { IconMail, IconScale } from '@tabler/icons-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'
import { tabOut, tabTo } from '../stories/keyboard'
import { Button } from './Button'
import { controlIcono } from '../stories/iconos'
import { Input } from './Input'

const meta = {
  title: 'Componentes/Input',
  component: Input,
  args: { label: 'Nombre', placeholder: 'Escribe tu nombre' },
  argTypes: { iconStart: { ...controlIcono, description: 'Icono delante del texto, dentro del campo.' } },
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
    const nombre = canvas.getByLabelText('Nombre')
    const correo = canvas.getByLabelText('Correo')

    await tabTo(nombre)
    await userEvent.keyboard('Ana')
    await expect(nombre).toHaveValue('Ana')
    await tabTo(correo)
    // El campo desactivado se salta y el foco pasa al botón.
    await tabTo(canvas.getByRole('button', { name: 'Enviar' }))
    await tabOut()
  },
}
