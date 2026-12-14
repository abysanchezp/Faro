import { IconTrash } from '@tabler/icons-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState, type ReactNode } from 'react'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { expectFocusVisible, tabTo } from '../stories/keyboard'
import { Button } from './Button'
import { Dialog, type DialogProps } from './Dialog'
import { Textarea } from './Textarea'

const meta = {
  title: 'Componentes/Dialog',
  component: Dialog,
  args: {
    open: false,
    onClose: fn(),
    heading: '¿Terminar el entrenamiento?',
    description: 'Guardaremos lo que llevas hecho hasta ahora.',
  },
  // El diálogo se abre con un botón, como en la app. open lo controla la historia.
  argTypes: { open: { control: false } },
  parameters: { docs: { story: { inline: false, height: '28rem' } } },
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

/** Botón que abre el diálogo y lo cierra cuando el diálogo avisa con onClose. */
type WithOpenerProps = Omit<DialogProps, 'footer'> & { opener: string; footer?: (close: () => void) => ReactNode }

function WithOpener({ opener, footer, ...args }: WithOpenerProps) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        {opener}
      </Button>
      <Dialog
        {...args}
        open={open}
        onClose={() => {
          close()
          args.onClose()
        }}
        footer={footer?.(close)}
      />
    </>
  )
}

/** Diálogo de confirmación. Se cierra con Esc, con el botón de cerrar o con los botones del pie. */
export const PorDefecto: Story = {
  render: (args) => (
    <WithOpener
      {...args}
      opener="Terminar"
      footer={(close) => (
        <>
          <Button variant="secondary" onClick={close}>
            Seguir entrenando
          </Button>
          <Button onClick={close}>Terminar</Button>
        </>
      )}
    />
  ),
}

/** Con un formulario dentro: el contenido va en children y los botones en footer. */
export const ConFormulario: Story = {
  name: 'Con formulario',
  args: { heading: 'Añadir una nota', description: 'Solo la verás tú.' },
  render: (args) => (
    <WithOpener
      {...args}
      opener="Añadir nota"
      footer={(close) => (
        <>
          <Button variant="secondary" onClick={close}>
            Cancelar
          </Button>
          <Button onClick={close}>Guardar</Button>
        </>
      )}
    >
      <Textarea label="Nota" placeholder="Cómo te has sentido hoy" />
    </WithOpener>
  ),
}

/** Para borrar algo sin vuelta atrás: el botón principal usa la variante error. */
export const Borrar: Story = {
  args: { heading: '¿Borrar este entrenamiento?', description: 'Se borrará para siempre y no lo podrás recuperar.' },
  render: (args) => (
    <WithOpener
      {...args}
      opener="Borrar entrenamiento"
      footer={(close) => (
        <>
          <Button variant="secondary" onClick={close}>
            Cancelar
          </Button>
          <Button variant="error" iconStart={IconTrash} onClick={close}>
            Borrar
          </Button>
        </>
      )}
    />
  ),
}

/**
 * Prueba de teclado (regla 2 de docs/accesibilidad.md): Enter abre el diálogo y el foco entra
 * en él (en el botón de cerrar); Tab recorre su contenido; al cerrarlo, el foco vuelve al botón
 * que lo abrió. Esc no se puede pulsar desde esta prueba (el navegador solo hace caso a una tecla
 * real), así que se comprueba aparte con el teclado de verdad.
 */
export const Teclado: Story = {
  args: { heading: 'Añadir una nota', description: 'Solo la verás tú.' },
  render: (args) => (
    <WithOpener
      {...args}
      opener="Añadir nota"
      footer={(close) => (
        <>
          <Button variant="secondary" onClick={close}>
            Cancelar
          </Button>
          <Button onClick={close}>Guardar</Button>
        </>
      )}
    >
      <Textarea label="Nota" rows={2} />
    </WithOpener>
  ),
  play: async ({ args, canvas }) => {
    const opener = canvas.getByRole('button', { name: 'Añadir nota' })

    await tabTo(opener)
    await userEvent.keyboard('{Enter}')
    const dialog = (await canvas.findByRole('dialog')) as HTMLDialogElement
    const inDialog = within(dialog)
    await expect(dialog).toHaveAccessibleName('Añadir una nota')
    // Al abrirse, el foco entra en el diálogo: en su primer elemento, el botón de cerrar.
    await waitFor(() => expectFocusVisible(inDialog.getByRole('button', { name: 'Cerrar' })))

    await tabTo(inDialog.getByLabelText('Nota'))
    await tabTo(inDialog.getByRole('button', { name: 'Cancelar' }))
    await userEvent.keyboard('{Enter}')

    await waitFor(() => expect(dialog.open).toBe(false))
    await expect(args.onClose).toHaveBeenCalled()
    // Al cerrarse, el foco vuelve al botón que abrió el diálogo.
    await expect(document.activeElement).toBe(opener)
  },
}
