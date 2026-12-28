import { IconArrowRight, IconPlayerPlay, IconPlus, IconSettings, IconTrash } from '@tabler/icons-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent } from 'storybook/test'
import { tabOut, tabTo } from '../stories/keyboard'
import { iconControl } from '../stories/icons'
import { Button } from '@/components'

const meta = {
  title: 'Componentes/Button',
  component: Button,
  args: { children: 'Botón' },
  argTypes: {
    iconStart: { ...iconControl, description: 'Icono delante del texto.' },
    iconEnd: { ...iconControl, description: 'Icono detrás del texto.' },
    icon: { ...iconControl, description: 'Icono del botón de solo icono (con iconOnly).' },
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
    <div className="flex flex-wrap items-center gap-space-md">
      <Button {...args} variant="primary">Primary</Button>
      <Button {...args} variant="secondary">Secondary</Button>
      <Button {...args} variant="ghost">Ghost</Button>
      <Button {...args} variant="error">Error</Button>
    </div>
  ),
}

export const Tamanos: Story = {
  name: 'Tamaños',
  render: (args) => (
    <div className="flex flex-wrap items-center gap-space-md">
      <Button {...args} size="sm">Pequeño</Button>
      <Button {...args} size="md">Mediano</Button>
      <Button {...args} size="lg">Grande</Button>
    </div>
  ),
}

export const ConIcono: Story = {
  name: 'Con icono',
  render: () => (
    <div className="flex flex-wrap items-center gap-space-md">
      <Button iconStart={IconPlus}>Icono delante</Button>
      <Button iconEnd={IconArrowRight}>Icono detrás</Button>
      <Button variant="secondary" iconStart={IconPlayerPlay} iconEnd={IconArrowRight}>Los dos</Button>
      <Button variant="error" iconStart={IconTrash}>Borrar</Button>
    </div>
  ),
}

export const Estados: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-space-md">
      <Button {...args}>Normal</Button>
      <Button {...args} isLoading>Guardando</Button>
      <Button variant="secondary" iconEnd={IconArrowRight} isLoading>Siguiente</Button>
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
    <div className="flex flex-wrap items-center gap-space-md">
      <Button iconOnly icon={IconPlus} aria-label="Añadir" variant="primary" />
      <Button iconOnly icon={IconPlayerPlay} aria-label="Empezar" variant="secondary" />
      <Button iconOnly icon={IconSettings} aria-label="Ajustes" variant="ghost" />
      <Button iconOnly icon={IconTrash} aria-label="Borrar" variant="error" />
    </div>
  ),
}

export const SoloIconoTamanos: Story = {
  name: 'Solo icono: tamaños y estados',
  render: () => (
    <div className="flex flex-wrap items-center gap-space-md">
      <Button iconOnly icon={IconPlus} aria-label="Añadir" size="sm" />
      <Button iconOnly icon={IconPlus} aria-label="Añadir" size="md" />
      <Button iconOnly icon={IconPlus} aria-label="Añadir" size="lg" />
      <Button iconOnly icon={IconPlus} aria-label="Guardando" isLoading />
      <Button iconOnly icon={IconPlus} aria-label="Añadir" disabled />
    </div>
  ),
}

export const AnchoCompleto: Story = {
  name: 'Ancho completo',
  args: { fullWidth: true, children: 'Ocupa todo el ancho' },
}

const onSave = fn()
const onSaveWhileLoading = fn()

/**
 * Prueba de teclado (regla 2 de docs/accesibilidad.md): Tab recorre los botones en orden
 * y cada uno muestra el anillo doble; Enter y Espacio los activan; el botón desactivado
 * se salta; el botón que está cargando sigue teniendo el foco, pero no se activa.
 */
export const Teclado: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-space-md">
      <Button onClick={onSave}>Guardar</Button>
      <Button variant="secondary">Cancelar</Button>
      <Button variant="error" iconOnly icon={IconTrash} aria-label="Borrar" />
      <Button disabled>Desactivado</Button>
      <Button isLoading onClick={onSaveWhileLoading}>Guardando</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    onSave.mockClear()
    onSaveWhileLoading.mockClear()
    const saveButton = canvas.getByRole('button', { name: 'Guardar' })
    const cancelButton = canvas.getByRole('button', { name: 'Cancelar' })
    const deleteButton = canvas.getByRole('button', { name: 'Borrar' })
    const savingButton = canvas.getByRole('button', { name: 'Guardando' })

    await tabTo(saveButton)
    await userEvent.keyboard('{Enter}')
    await expect(onSave).toHaveBeenCalledTimes(1)
    await userEvent.keyboard(' ')
    await expect(onSave).toHaveBeenCalledTimes(2)

    await tabTo(cancelButton)
    await tabTo(deleteButton)
    // El botón desactivado se salta y el foco pasa al que está cargando.
    await tabTo(savingButton)
    await userEvent.keyboard('{Enter}')
    await expect(onSaveWhileLoading).not.toHaveBeenCalled()
    await tabOut()
  },
}
