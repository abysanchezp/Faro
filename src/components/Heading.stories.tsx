import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { tabOut } from '../stories/keyboard'
import { Button, Card, Heading } from '@/components'

const meta = {
  title: 'Componentes/Heading',
  component: Heading,
  args: {
    level: 1,
    children: 'Tus citas',
  },
  argTypes: { children: { control: 'text' } },
} satisfies Meta<typeof Heading>

export default meta
type Story = StoryObj<typeof meta>

export const PorDefecto: Story = {
  name: 'Por defecto',
}

/** Los tres tamaños, con el mismo nivel: el tamaño no cambia el nivel. */
export const Tamanos: Story = {
  name: 'Tamaños',
  render: (args) => (
    <div className="flex flex-col gap-space-lg">
      <Heading {...args} level={2} size="sm">Tamaño sm</Heading>
      <Heading {...args} level={2} size="md">Tamaño md</Heading>
      <Heading {...args} level={2} size="lg">Tamaño lg</Heading>
    </div>
  ),
}

/** Los seis niveles, en orden y sin saltar ninguno, con el mismo tamaño: el nivel no cambia cómo se ve. */
export const Niveles: Story = {
  render: () => (
    <div className="flex flex-col gap-space-md">
      <Heading level={1} size="sm">Nivel 1</Heading>
      <Heading level={2} size="sm">Nivel 2</Heading>
      <Heading level={3} size="sm">Nivel 3</Heading>
      <Heading level={4} size="sm">Nivel 4</Heading>
      <Heading level={5} size="sm">Nivel 5</Heading>
      <Heading level={6} size="sm">Nivel 6</Heading>
    </div>
  ),
  play: async ({ canvas }) => {
    for (const level of [1, 2, 3, 4, 5, 6]) {
      await expect(canvas.getByRole('heading', { level, name: `Nivel ${level}` })).toBeInTheDocument()
    }
  },
}

/**
 * Lectura con lector de pantalla (regla 4 de docs/accesibilidad.md): el nivel sale de la
 * estructura. Un solo nivel 1, las secciones con nivel 2 y las tarjetas de dentro, con nivel 3.
 */
export const NivelesEnUnaPantalla: Story = {
  name: 'Niveles en una pantalla',
  render: () => (
    <div className="flex flex-col gap-space-xl">
      <Heading level={1}>Tus citas</Heading>
      <section aria-labelledby="this-week" className="flex flex-col gap-space-md">
        <Heading level={2} size="sm" id="this-week">Esta semana</Heading>
        <Card heading="Revisión ginecológica" headingLevel={3} description="Jueves, 10:30" />
      </section>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: 'Tus citas' })).toBeInTheDocument()
    await expect(canvas.getByRole('heading', { level: 2, name: 'Esta semana' })).toBeInTheDocument()
    await expect(canvas.getByRole('region', { name: 'Esta semana' })).toBeInTheDocument()
  },
}

/** Teclado (regla 2): el título no recibe el foco. Tab pasa de largo hasta el botón. */
export const Teclado: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-space-md">
      <Heading {...args} />
      <Button>Pedir cita</Button>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(document.activeElement).toBe(canvas.getByRole('button', { name: 'Pedir cita' }))
    await tabOut()
  },
}
