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
    heading: 'Fuerza: tren inferior',
    description: '45 minutos · 6 ejercicios',
    children: <p className="text-body">Sentadillas, zancadas y puente de glúteo.</p>,
  },
  argTypes: { icon: controlIcono, footer: { control: false }, children: { control: false } },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

// Limita el ancho de las historias que enseñan una sola tarjeta.
const estrecho: Story['decorators'] = [(Story) => <div className="max-w-size-container-sm"><Story /></div>]

/** Tarjeta por defecto. Prueba a cambiar sus opciones en el panel de controles. */
export const PorDefecto: Story = { decorators: estrecho }

export const Variantes: Story = {
  render: (args) => (
    <div className="grid gap-space-xl md:grid-cols-3">
      <Card {...args} variant="primary" heading="Primary" description="Con sombra" />
      <Card {...args} variant="secondary" heading="Secondary" description="Con borde (por defecto)" />
      <Card {...args} variant="ghost" heading="Ghost" description="Con fondo gris suave" />
    </div>
  ),
}

export const ConIconoYPie: Story = {
  decorators: estrecho,
  name: 'Con icono y pie',
  args: {
    icon: IconBarbell,
    footer: <Button size="sm" iconStart={IconPlayerPlay}>Empezar</Button>,
  },
}

export const Comida: Story = {
  decorators: estrecho,
  args: {
    variant: 'primary',
    icon: IconApple,
    heading: 'Comida',
    description: 'Rica en hierro',
    children: <p className="text-body">Lentejas con espinacas y un cítrico de postre.</p>,
    footer: <Badge color="brand" iconStart={IconDroplet}>Hierro</Badge>,
  },
}

export const SoloContenido: Story = {
  decorators: estrecho,
  name: 'Solo contenido',
  args: {
    heading: undefined,
    description: undefined,
    children: <p className="text-body">Una tarjeta sin cabecera ni pie.</p>,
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
        <Button size="sm" iconStart={IconPlayerPlay}>Empezar</Button>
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

/**
 * Lectura con lector de pantalla (regla 4 de docs/accesibilidad.md): el título de la tarjeta
 * es un encabezado de un nivel más que el de la sección en la que va (headingLevel).
 */
export const NivelDelTitulo: Story = {
  name: 'Nivel del título',
  render: (args) => (
    <section className="flex flex-col gap-space-lg">
      <h2 className="text-heading">Entrenamientos de hoy</h2>
      <Card {...args} headingLevel={3} heading="Fuerza: tren inferior" />
      <Card {...args} headingLevel={3} heading="Paseo suave" description="20 minutos" />
    </section>
  ),
}
