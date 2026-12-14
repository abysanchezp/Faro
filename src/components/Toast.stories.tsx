import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, fn, userEvent, waitFor } from 'storybook/test'
import { tabOut, tabTo } from '../stories/keyboard'
import { Button } from './Button'
import { Toast } from './Toast'

const meta = {
  title: 'Componentes/Toast',
  component: Toast,
  args: {
    color: 'success',
    heading: 'Entrenamiento guardado',
    children: 'Lo encontrarás en tu historial.',
  },
  argTypes: {
    color: { control: 'inline-radio', options: ['neutral', 'success', 'warning', 'error', 'info'] },
    children: { control: 'text' },
  },
} satisfies Meta<typeof Toast>

export default meta
type Story = StoryObj<typeof meta>

/** Aviso por defecto. Prueba a cambiar sus opciones en el panel de controles. */
export const PorDefecto: Story = {}

/** Un color para cada tipo de aviso. Cada uno tiene su icono, para no depender solo del color. */
export const Colores: Story = {
  render: () => (
    <div className="flex flex-col gap-space-md">
      <Toast color="neutral" heading="Recordatorio">
        Hoy toca entrenamiento de fuerza.
      </Toast>
      <Toast color="success" heading="Entrenamiento guardado">
        Lo encontrarás en tu historial.
      </Toast>
      <Toast color="info" heading="Nueva semana">
        Tu plan se ha actualizado con 3 sesiones.
      </Toast>
      <Toast color="warning" heading="Sin conexión">
        Guardaremos tus cambios cuando vuelvas a tener internet.
      </Toast>
      <Toast color="error" heading="No se ha podido guardar">
        Revisa tu conexión y vuelve a intentarlo.
      </Toast>
    </div>
  ),
}

export const SinTitulo: Story = {
  name: 'Sin título',
  args: { heading: undefined, color: 'info', children: 'Tu plan se ha actualizado.' },
}

/** Con onClose, el aviso muestra un botón para cerrarlo. */
export const ConBotonDeCerrar: Story = {
  name: 'Con botón de cerrar',
  args: { onClose: fn() },
}

/** Aviso que aparece abajo en la pantalla al pulsar un botón. Dónde aparece lo decide la pantalla. */
export const EnLaPantalla: Story = {
  name: 'En la pantalla',
  parameters: { docs: { story: { inline: false, height: '16rem' } } },
  render: function Render(args) {
    const [visible, setVisible] = useState(false)
    return (
      <>
        <Button onClick={() => setVisible(true)}>Guardar entrenamiento</Button>
        {visible && (
          <div className="fixed inset-x-space-lg bottom-space-lg flex justify-center">
            <Toast {...args} onClose={() => setVisible(false)} />
          </div>
        )}
      </>
    )
  },
}

/**
 * Prueba de teclado (regla 2 de docs/accesibilidad.md): Tab llega al botón de cerrar con el
 * anillo doble y Enter cierra el aviso.
 */
export const Teclado: Story = {
  args: { onClose: fn() },
  render: function Render(args) {
    const [visible, setVisible] = useState(true)
    return visible ? (
      <Toast
        {...args}
        onClose={() => {
          setVisible(false)
          args.onClose?.()
        }}
      />
    ) : (
      <p className="text-body">Aviso cerrado.</p>
    )
  },
  play: async ({ args, canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('Entrenamiento guardado')
    await tabTo(canvas.getByRole('button', { name: 'Cerrar aviso' }))
    await userEvent.keyboard('{Enter}')
    await expect(args.onClose).toHaveBeenCalled()
    await waitFor(() => expect(canvas.queryByRole('status')).toBeNull())
    await tabOut()
  },
}
