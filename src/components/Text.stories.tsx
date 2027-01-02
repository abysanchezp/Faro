import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { tabOut } from '../stories/keyboard'
import { Button, Heading, Text } from '@/components'

const meta = {
  title: 'Componentes/Text',
  component: Text,
  args: {
    children: 'Puedes cambiar la cita hasta 24 horas antes.',
  },
  argTypes: { children: { control: 'text' } },
} satisfies Meta<typeof Text>

export default meta
type Story = StoryObj<typeof meta>

export const PorDefecto: Story = {
  name: 'Por defecto',
}

/** Los dos pesos: el texto principal y el secundario, más suave. */
export const Variantes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-space-md">
      <Text {...args} variant="primary">Texto principal: lo que hay que leer.</Text>
      <Text {...args} variant="secondary">Texto secundario: una explicación, una hora, una ayuda.</Text>
    </div>
  ),
}

/** Los dos estilos: el cuerpo y la nota. Los dos miden 16 px; la nota tiene menos espacio entre líneas. */
export const Tamanos: Story = {
  name: 'Tamaños',
  render: (args) => (
    <div className="flex flex-col gap-space-md">
      <Text {...args} size="md">
        Cuerpo (md): el texto de los párrafos. Puedes cambiar la cita hasta 24 horas antes y, si no puedes venir, buscamos otro día.
      </Text>
      <Text {...args} size="sm">
        Nota (sm): para textos cortos de una o dos líneas. Puedes cambiar la cita hasta 24 horas antes y, si no puedes venir, buscamos otro día.
      </Text>
    </div>
  ),
}

/** Lector de pantalla (regla 4): es un párrafo, no un título. Debajo de un Heading, explica la sección. */
export const EnUnaPantalla: Story = {
  name: 'En una pantalla',
  render: () => (
    <div className="flex flex-col gap-space-xs">
      <Heading level={1}>Tus citas</Heading>
      <Text variant="secondary">Aquí ves las citas de este mes y puedes pedir una nueva.</Text>
      <Text>Tu próxima cita es el martes a las 10:00, con la fisioterapeuta.</Text>
      <Text variant="secondary" size="sm">
        Puedes cambiarla hasta 24 horas antes.
      </Text>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('heading')).toHaveLength(1)
    await expect(canvas.getAllByRole('paragraph')).toHaveLength(3)
  },
}

/** Teclado (regla 2): el párrafo no recibe el foco. Tab pasa de largo hasta el botón. */
export const Teclado: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-space-md">
      <Text {...args} />
      <Button>Pedir cita</Button>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(document.activeElement).toBe(canvas.getByRole('button', { name: 'Pedir cita' }))
    await tabOut()
  },
}
