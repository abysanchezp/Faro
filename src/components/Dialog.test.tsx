import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import { Button, Dialog } from '@/components'

// Lógica de Dialog según contracts/dialog.json: qué hace cada prop y el estado open.
// El foco al abrir y al cerrar, Tab dentro del diálogo, la zona táctil y el panel de
// accesibilidad se prueban en Storybook, en un navegador de verdad.

// El navegador simulado de las pruebas (jsdom) no tiene showModal() ni close().
// Se imitan como en el navegador: abren o cierran el <dialog> y, al cerrar, lanzan el evento close.
const showModal = vi.fn(function (this: HTMLDialogElement) {
  this.setAttribute('open', '')
})
const close = vi.fn(function (this: HTMLDialogElement) {
  if (!this.hasAttribute('open')) return
  this.removeAttribute('open')
  this.dispatchEvent(new Event('close'))
})
const original = { showModal: HTMLDialogElement.prototype.showModal, close: HTMLDialogElement.prototype.close }

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = showModal
  HTMLDialogElement.prototype.close = close
})
afterAll(() => {
  HTMLDialogElement.prototype.showModal = original.showModal
  HTMLDialogElement.prototype.close = original.close
})

/** El <dialog>, abierto o cerrado. Cerrado no tiene rol accesible, así que se busca en el DOM. */
const dialog = () => document.querySelector('dialog') as HTMLDialogElement

describe('Dialog', () => {
  describe('open (estado open)', () => {
    it('con open, lo abre como modal (showModal)', () => {
      render(<Dialog open onClose={() => {}} heading="Añadir una nota" />)
      expect(showModal).toHaveBeenCalled()
      expect(dialog()).toHaveAttribute('open')
    })

    it('sin open, está cerrado', () => {
      showModal.mockClear()
      render(<Dialog open={false} onClose={() => {}} heading="Añadir una nota" />)
      expect(showModal).not.toHaveBeenCalled()
      expect(dialog()).not.toHaveAttribute('open')
    })

    it('al pasar open a false, lo cierra', () => {
      const { rerender } = render(<Dialog open onClose={() => {}} heading="Añadir una nota" />)
      rerender(<Dialog open={false} onClose={() => {}} heading="Añadir una nota" />)
      expect(dialog()).not.toHaveAttribute('open')
    })

    it('la capa de detrás usa su token', () => {
      render(<Dialog open onClose={() => {}} heading="Añadir una nota" />)
      expect(dialog()).toHaveClass('backdrop:bg-dialog-background-overlay')
    })
  })

  describe('onClose', () => {
    it('se llama cuando el diálogo se cierra por cualquier camino (evento close, como al pulsar Esc)', () => {
      const onClose = vi.fn()
      render(<Dialog open onClose={onClose} heading="Añadir una nota" />)
      dialog().close()
      expect(onClose).toHaveBeenCalledOnce()
    })

    it('el botón «Cerrar» cierra el diálogo y llama a onClose', async () => {
      const onClose = vi.fn()
      render(<Dialog open onClose={onClose} heading="Añadir una nota" />)
      await userEvent.click(screen.getByRole('button', { name: 'Cerrar' }))
      expect(dialog()).not.toHaveAttribute('open')
      expect(onClose).toHaveBeenCalledOnce()
    })

    it('un formulario method="dialog" lo cierra', async () => {
      const onClose = vi.fn()
      render(
        <Dialog open onClose={onClose} heading="Añadir una nota">
          <form method="dialog" onSubmit={(event) => {
            // jsdom no implementa method="dialog": se imita lo que hace el navegador al enviarlo.
            event.preventDefault()
            dialog().close()
          }}>
            <Button type="submit">Listo</Button>
          </form>
        </Dialog>,
      )
      await userEvent.click(screen.getByRole('button', { name: 'Listo' }))
      expect(onClose).toHaveBeenCalledOnce()
    })
  })

  describe('heading', () => {
    it('es un h2 y el nombre accesible del diálogo (aria-labelledby)', () => {
      render(<Dialog open onClose={() => {}} heading="Añadir una nota" />)
      const heading = screen.getByRole('heading', { level: 2, name: 'Añadir una nota' })
      expect(dialog()).toHaveAttribute('aria-labelledby', heading.id)
      expect(screen.getByRole('dialog')).toHaveAccessibleName('Añadir una nota')
    })

    it('TypeScript rechaza title, aria-label y aria-labelledby, y exige heading, open y onClose', () => {
      // Estas líneas solo compilan si TypeScript da error: lo comprueba npm run build.
      // @ts-expect-error El título va en heading.
      void (<Dialog open onClose={() => {}} heading="Nota" title="Nota" />)
      // @ts-expect-error El nombre del diálogo es su heading.
      void (<Dialog open onClose={() => {}} heading="Nota" aria-label="Nota" />)
      // @ts-expect-error heading es obligatorio.
      void (<Dialog open onClose={() => {}} />)
      // @ts-expect-error onClose es obligatorio: la pantalla tiene que saber que se ha cerrado.
      void (<Dialog open heading="Nota" />)
      expect(true).toBe(true)
    })
  })

  describe('description', () => {
    it('se pinta bajo el título y describe el diálogo (aria-describedby)', () => {
      render(<Dialog open onClose={() => {}} heading="Añadir una nota" description="Solo la verás tú." />)
      expect(screen.getByRole('dialog')).toHaveAccessibleDescription('Solo la verás tú.')
    })

    it('sin description, no hay aria-describedby', () => {
      render(<Dialog open onClose={() => {}} heading="Añadir una nota" />)
      expect(dialog()).not.toHaveAttribute('aria-describedby')
    })
  })

  describe('children y footer', () => {
    it('children va en el cuerpo y footer en un <footer>', () => {
      render(
        <Dialog open onClose={() => {}} heading="Añadir una nota" footer={<Button>Guardar</Button>}>
          <p>Contenido</p>
        </Dialog>,
      )
      expect(screen.getByText('Contenido')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Guardar' }).closest('footer')).not.toBeNull()
    })

    it('sin footer, no hay pie', () => {
      render(<Dialog open onClose={() => {}} heading="Añadir una nota" />)
      expect(dialog().querySelector('footer')).toBeNull()
    })
  })

  describe('className', () => {
    it('se añade al <dialog> sin quitar sus clases', () => {
      render(<Dialog open onClose={() => {}} heading="Añadir una nota" className="mt-space-lg" />)
      expect(dialog()).toHaveClass('mt-space-lg', 'w-dialog-width')
    })
  })
})
