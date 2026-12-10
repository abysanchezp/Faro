import { IconApple, IconBarbell, IconDroplet, IconPlayerPlay } from '@tabler/icons-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { tabOut, tabTo } from '../stories/keyboard'
import { controlIcono } from '../stories/iconos'
import { Badge } from './Badge'
import { Button } from './Button'
import { Card } from './Card'

const meta = {
  title: 'Componentes/Card',
  component: Card,
  args: {
    title: 'Fuerza: tren inferior',
    description: '45 minutos · 6 ejercicios',
    children: <p className="text-sm">Sentadillas, zancadas y puente de glúteo.</p>,
  },
  argTypes: { icon: controlIcono, footer: { control: false }, children: { control: false } },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

// Limita el ancho de las historias que enseñan una sola tarjeta.
const estrecho: Story['decorators'] = [(Story) => <div className="max-w-sm"><Story /></div>]

/** Tarjeta por defecto. Prueba a cambiar sus opciones en el panel de controles. */
export const PorDefecto: Story = { decorators: estrecho }

export const Variantes: Story = {
  render: (args) => (
    <div className="grid gap-6 md:grid-cols-3">
      <Card {...args} variant="outlined" title="Outlined" />
      <Card {...args} variant="elevated" title="Elevated" />
      <Card {...args} variant="filled" title="Filled" />
    </div>
  ),
}

export const ConIconoYPie: Story = {
  decorators: estrecho,
  name: 'Con icono y pie',
  args: {
    icon: IconBarbell,
    footer: <Button size="sm" icon={IconPlayerPlay}>Empezar</Button>,
  },
}

export const Comida: Story = {
  decorators: estrecho,
  args: {
    variant: 'elevated',
    icon: IconApple,
    title: 'Comida',
    description: 'Rica en hierro',
    children: <p className="text-sm">Lentejas con espinacas y un cítrico de postre.</p>,
    footer: <Badge color="red" icon={IconDroplet}>Hierro</Badge>,
  },
}

export const SoloContenido: Story = {
  decorators: estrecho,
  name: 'Solo contenido',
  args: {
    title: undefined,
    description: undefined,
    children: <p className="text-sm">Una tarjeta sin cabecera ni pie.</p>,
  },
}

/**
 * Prueba de teclado (regla 2 de docs/accesibilidad.md): la tarjeta no recibe el foco,
 * pero lo que lleva dentro sí, en orden y con el anillo doble.
 */
export const Teclado: Story = {
  decorators: estrecho,
  args: {
    icon: IconBarbell,
    footer: (
      <>
        <Button size="sm" icon={IconPlayerPlay}>Empezar</Button>
        <Button size="sm" variant="ghost">Más tarde</Button>
      </>
    ),
  },
  play: async ({ canvas }) => {
    await tabTo(canvas.getByRole('button', { name: 'Empezar' }))
    await tabTo(canvas.getByRole('button', { name: 'Más tarde' }))
    await tabOut()
  },
}
