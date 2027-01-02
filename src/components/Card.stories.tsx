import { IconApple, IconBarbell, IconDroplet, IconPlayerPlay } from '@tabler/icons-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { tabOut, tabTo } from '../stories/keyboard'
import { iconControl } from '../stories/icons'
import { Badge, Button, Card } from '@/components'

const meta = {
  title: 'Componentes/Card',
  component: Card,
  args: {
    heading: 'Fuerza: tren inferior',
    description: '45 minutos · 6 ejercicios',
    children: <p className="text-body">Sentadillas, zancadas y puente de glúteo.</p>,
  },
  argTypes: { icon: iconControl, footer: { control: false }, children: { control: false } },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

// Limita el ancho de las historias que enseñan una sola tarjeta.
const narrow: Story['decorators'] = [(Story) => <div className="max-w-size-container-sm"><Story /></div>]

/** Tarjeta por defecto. Prueba a cambiar sus opciones en el panel de controles. */
export const PorDefecto: Story = { decorators: narrow }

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
  decorators: narrow,
  name: 'Con icono y pie',
  args: {
    icon: IconBarbell,
    footer: <Button size="sm" iconStart={IconPlayerPlay}>Empezar</Button>,
  },
}

/** Con una línea de datos de apoyo (details) bajo la descripción: dónde es la cita y con quién. */
export const ConDetalles: Story = {
  decorators: narrow,
  name: 'Con detalles',
  args: {
    heading: 'Revisión ginecológica',
    description: 'Jueves 14, a las 10:30',
    details: 'Centro de salud Norte · Consulta 3',
    children: undefined,
    footer: <Button size="sm" variant="error">Cancelar cita</Button>,
  },
}

export const Comida: Story = {
  decorators: narrow,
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
  decorators: narrow,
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
  decorators: narrow,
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

/**
 * Todos los niveles de headingLevel, del 2 al 6. Cada tarjeta va un nivel por debajo de la
 * anterior, como si cada una estuviera dentro de la sección de la de arriba: así los
 * encabezados no se saltan ningún nivel (regla 4 de docs/accesibilidad.md). El tamaño del
 * título es el mismo en todos: el nivel lo decide la estructura, no el aspecto.
 */
export const TodosLosNiveles: Story = {
  name: 'Todos los niveles del título',
  decorators: narrow,
  render: (args) => (
    <div className="flex flex-col gap-space-md">
      <Card {...args} headingLevel={2} heading="Plan de la semana" description="Nivel 2" children={undefined} />
      <Card {...args} headingLevel={3} heading="Lunes" description="Nivel 3" children={undefined} />
      <Card {...args} headingLevel={4} heading="Fuerza: tren inferior" description="Nivel 4" children={undefined} />
      <Card {...args} headingLevel={5} heading="Calentamiento" description="Nivel 5" children={undefined} />
      <Card {...args} headingLevel={6} heading="Movilidad de cadera" description="Nivel 6" children={undefined} />
    </div>
  ),
}
