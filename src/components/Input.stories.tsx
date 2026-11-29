import { IconMail, IconScale } from '@tabler/icons-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { controlIcono } from '../stories/iconos'
import { Input } from './Input'

const meta = {
  title: 'Componentes/Input',
  component: Input,
  args: { label: 'Nombre', placeholder: 'Escribe tu nombre' },
  argTypes: { icon: controlIcono },
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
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
  args: { label: 'Correo', type: 'email', placeholder: 'nombre@correo.com', icon: IconMail },
}

export const Tamanos: Story = {
  name: 'Tamaños',
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Input {...args} size="sm" label="Pequeño" />
      <Input {...args} size="md" label="Mediano" />
      <Input {...args} size="lg" label="Grande" />
    </div>
  ),
}

export const Estados: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Input {...args} label="Normal" />
      <Input {...args} label="Con error" type="number" icon={IconScale} defaultValue="0" error="Escribe un peso válido." />
      <Input {...args} label="Desactivado" disabled defaultValue="No se puede editar" />
    </div>
  ),
}
