import { IconHeart, IconPlayerPlay, IconPlus, IconSettings, IconTrash } from '@tabler/icons-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent } from 'storybook/test'
import { tabOut, tabTo } from '../stories/keyboard'
import { controlIcono } from '../stories/iconos'
import { Button } from './Button'

const meta = {
  title: 'Componentes/Button',
  component: Button,
  args: { children: 'Botón' },
  argTypes: {
    icon: controlIcono,
    iconOnly: {
      control: 'boolean',
      description: 'Si es true, el botón muestra solo el icono, sin texto. Necesita `icon` y `aria-label`.',
    },
    'aria-label': {
      control: 'text',
      description: 'Texto para lectores de pantalla. Obligatorio cuando el botón es solo icono.',
    },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

/** Botón por defecto. Prueba a cambiar sus opciones en el panel de controles. */
export const PorDefecto: Story = {}

export const Variantes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} variant="solid">Solid</Button>
      <Button {...args} variant="soft">Soft</Button>
      <Button {...args} variant="outline">Outline</Button>
      <Button {...args} variant="ghost">Ghost</Button>
      <Button {...args} variant="danger">Danger</Button>
    </div>
  ),
}

export const Tamanos: Story = {
  name: 'Tamaños',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} size="sm">Pequeño</Button>
      <Button {...args} size="md">Mediano</Button>
      <Button {...args} size="lg">Grande</Button>
    </div>
  ),
}

export const ConIcono: Story = {
  name: 'Con icono',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} icon={IconPlus}>Icono a la izquierda</Button>
      <Button {...args} icon={IconPlayerPlay} iconPosition="right">Icono a la derecha</Button>
      <Button {...args} variant="danger" icon={IconTrash}>Borrar</Button>
    </div>
  ),
}

export const Estados: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args}>Normal</Button>
      <Button {...args} loading>Guardando</Button>
      <Button {...args} disabled>Desactivado</Button>
    </div>
  ),
}

/**
 * Botón con solo icono, sin texto. Es redondo y necesita `aria-label`:
 * el texto que leen los lectores de pantalla y que aparece al pasar el ratón.
 */
export const SoloIcono: Story = {
  name: 'Solo icono',
  args: { iconOnly: true, icon: IconPlus, 'aria-label': 'Añadir' },
}

export const SoloIconoVariantes: Story = {
  name: 'Solo icono: variantes',
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button iconOnly icon={IconPlus} aria-label="Añadir" variant="solid" />
      <Button iconOnly icon={IconHeart} aria-label="Favorito" variant="soft" />
      <Button iconOnly icon={IconPlayerPlay} aria-label="Empezar" variant="outline" />
      <Button iconOnly icon={IconSettings} aria-label="Ajustes" variant="ghost" />
      <Button iconOnly icon={IconTrash} aria-label="Borrar" variant="danger" />
    </div>
  ),
}

export const SoloIconoTamanos: Story = {
  name: 'Solo icono: tamaños y estados',
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button iconOnly icon={IconPlus} aria-label="Añadir" size="sm" />
      <Button iconOnly icon={IconPlus} aria-label="Añadir" size="md" />
      <Button iconOnly icon={IconPlus} aria-label="Añadir" size="lg" />
      <Button iconOnly icon={IconPlus} aria-label="Guardando" loading />
      <Button iconOnly icon={IconPlus} aria-label="Añadir" disabled />
    </div>
  ),
}

export const AnchoCompleto: Story = {
  name: 'Ancho completo',
  args: { fullWidth: true, children: 'Ocupa todo el ancho' },
}

const alGuardar = fn()
const alGuardarCargando = fn()

/**
 * Prueba de teclado (regla 2 de docs/accesibilidad.md): Tab recorre los botones en orden
 * y cada uno muestra el anillo doble; Enter y Espacio los activan; el botón desactivado
 * se salta; el botón que está cargando sigue teniendo el foco, pero no se activa.
 */
export const Teclado: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button onClick={alGuardar}>Guardar</Button>
      <Button variant="outline">Cancelar</Button>
      <Button variant="danger" iconOnly icon={IconTrash} aria-label="Borrar" />
      <Button disabled>Desactivado</Button>
      <Button loading onClick={alGuardarCargando}>Guardando</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    alGuardar.mockClear()
    alGuardarCargando.mockClear()
    const guardar = canvas.getByRole('button', { name: 'Guardar' })
    const cancelar = canvas.getByRole('button', { name: 'Cancelar' })
    const borrar = canvas.getByRole('button', { name: 'Borrar' })
    const guardando = canvas.getByRole('button', { name: 'Guardando' })

    await tabTo(guardar)
    await userEvent.keyboard('{Enter}')
    await expect(alGuardar).toHaveBeenCalledTimes(1)
    await userEvent.keyboard(' ')
    await expect(alGuardar).toHaveBeenCalledTimes(2)

    await tabTo(cancelar)
    await tabTo(borrar)
    // El botón desactivado se salta y el foco pasa al que está cargando.
    await tabTo(guardando)
    await userEvent.keyboard('{Enter}')
    await expect(alGuardarCargando).not.toHaveBeenCalled()
    await tabOut()
  },
}
