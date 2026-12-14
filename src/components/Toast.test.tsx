import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Toast } from '@/components'

// Lógica de Toast según contracts/toast.json: qué hace cada prop y cada estado.
// El teclado, la zona táctil y el panel de accesibilidad se prueban en Storybook.

describe('Toast', () => {
  describe('children', () => {
    it('pinta el mensaje', () => {
      render(<Toast>Tu plan se ha actualizado.</Toast>)
      expect(screen.getByRole('status')).toHaveTextContent('Tu plan se ha actualizado.')
    })
  })

  describe('color (estado urgent)', () => {
    it("es 'neutral' por defecto: campana y role=\"status\"", () => {
      render(<Toast>Hoy toca fuerza.</Toast>)
      const toast = screen.getByRole('status')
      expect(toast.querySelector('svg')).toHaveClass('tabler-icon-bell', 'text-toast-icon-neutral')
    })

    it.each([
      ['neutral', 'status', 'tabler-icon-bell'],
      ['success', 'status', 'tabler-icon-circle-check'],
      ['info', 'status', 'tabler-icon-info-circle'],
      ['warning', 'alert', 'tabler-icon-alert-triangle'],
      ['error', 'alert', 'tabler-icon-alert-circle'],
    ] as const)("'%s' usa role=\"%s\" y su propio icono (%s), del color del rol", (color, role, icon) => {
      render(<Toast color={color}>Mensaje</Toast>)
      const svg = screen.getByRole(role).querySelector('svg')
      expect(svg).toHaveClass(icon, `text-toast-icon-${color}`)
      expect(svg).toHaveAttribute('aria-hidden', 'true')
    })
  })

  describe('heading', () => {
    it('pinta el título sobre el mensaje, y el mensaje pasa a gris', () => {
      render(<Toast heading="Entrenamiento guardado">Lo encontrarás en tu historial.</Toast>)
      expect(screen.getByText('Entrenamiento guardado')).toHaveClass('text-toast-title')
      expect(screen.getByText('Lo encontrarás en tu historial.')).toHaveClass('text-toast-text-neutral-subtle')
    })

    it('sin heading, el mensaje va en el color de texto normal', () => {
      render(<Toast>Tu plan se ha actualizado.</Toast>)
      expect(screen.getByText('Tu plan se ha actualizado.')).toHaveClass('text-toast-text-neutral')
      expect(screen.getByText('Tu plan se ha actualizado.')).not.toHaveClass('text-toast-text-neutral-subtle')
    })
  })

  describe('onClose (estado dismissible)', () => {
    it('muestra el botón «Cerrar aviso», que la llama', async () => {
      const onClose = vi.fn()
      render(<Toast onClose={onClose}>Guardado.</Toast>)
      await userEvent.click(screen.getByRole('button', { name: 'Cerrar aviso' }))
      expect(onClose).toHaveBeenCalledOnce()
    })

    it('sin onClose, no hay botón de cerrar', () => {
      render(<Toast>Guardado.</Toast>)
      expect(screen.queryByRole('button')).toBeNull()
    })

    it('no desaparece solo: sigue ahí pasado un buen rato', () => {
      vi.useFakeTimers()
      render(<Toast onClose={() => {}}>Guardado.</Toast>)
      vi.advanceTimersByTime(60_000)
      expect(screen.getByRole('status')).toBeInTheDocument()
      vi.useRealTimers()
    })
  })

  describe('className', () => {
    it('se añade sin quitar sus clases (para colocarlo en la pantalla)', () => {
      render(<Toast className="mx-auto">Guardado.</Toast>)
      expect(screen.getByRole('status')).toHaveClass('mx-auto', 'max-w-toast-max-width')
    })
  })

  it('TypeScript rechaza title, role y los colores que no tiene', () => {
    // Estas líneas solo compilan si TypeScript da error: lo comprueba npm run build.
    // @ts-expect-error El título va en heading.
    void (<Toast title="Guardado">Mensaje</Toast>)
    // @ts-expect-error El rol lo pone el aviso según su color.
    void (<Toast role="alert">Mensaje</Toast>)
    // @ts-expect-error Toast no tiene el color brand.
    void (<Toast color="brand">Mensaje</Toast>)
    // @ts-expect-error El mensaje es obligatorio.
    void (<Toast heading="Guardado" />)
    expect(true).toBe(true)
  })
})
