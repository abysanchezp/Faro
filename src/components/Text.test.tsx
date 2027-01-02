import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Text } from '@/components'

// Lógica de Text según contracts/text.json: qué hace cada prop.
// El panel de accesibilidad y el teclado se prueban en Storybook.

describe('Text', () => {
  afterEach(() => vi.restoreAllMocks())

  it('pinta un párrafo (<p>) con el texto de children', () => {
    render(<Text>Tu próxima cita es el martes.</Text>)
    const p = screen.getByText('Tu próxima cita es el martes.')
    expect(p.tagName).toBe('P')
  })

  describe('variant', () => {
    it("es 'primary' por defecto: el color del texto principal", () => {
      render(<Text>Principal</Text>)
      expect(screen.getByText('Principal')).toHaveClass('text-text-text-neutral')
      expect(screen.getByText('Principal')).not.toHaveClass('text-text-text-neutral-subtle')
    })

    it("variant 'secondary' usa el color del texto secundario", () => {
      render(<Text variant="secondary">Secundario</Text>)
      expect(screen.getByText('Secundario')).toHaveClass('text-text-text-neutral-subtle')
    })

    it('no cambia el tamaño', () => {
      render(<Text variant="secondary">Secundario</Text>)
      expect(screen.getByText('Secundario')).toHaveClass('text-text-md')
    })
  })

  describe('size', () => {
    it("es 'md' por defecto", () => {
      render(<Text>Cuerpo</Text>)
      expect(screen.getByText('Cuerpo')).toHaveClass('text-text-md')
    })

    it.each(['sm', 'md'] as const)("size '%s' usa sus tokens (text-text-%s)", (size) => {
      render(<Text size={size}>Texto</Text>)
      expect(screen.getByText('Texto')).toHaveClass(`text-text-${size}`)
    })

    it('no cambia el color', () => {
      render(<Text size="sm">Nota</Text>)
      expect(screen.getByText('Nota')).toHaveClass('text-text-text-neutral')
    })
  })

  describe('children', () => {
    it('avisa en la consola si el párrafo está vacío', () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {})
      render(<Text>{'  '}</Text>)
      expect(error).toHaveBeenCalledWith(expect.stringContaining('Faro · Text'))
    })

    it('no avisa si tiene texto', () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {})
      render(<Text>Hola</Text>)
      expect(error).not.toHaveBeenCalled()
    })
  })

  it('pasa el id al párrafo', () => {
    render(<Text id="help">Ayuda</Text>)
    expect(screen.getByText('Ayuda')).toHaveAttribute('id', 'help')
  })

  it('añade className al final, para colocarlo', () => {
    render(<Text className="mt-space-md">Colocado</Text>)
    const p = screen.getByText('Colocado')
    expect(p).toHaveClass('mt-space-md', 'text-text-md', 'text-text-text-neutral')
    expect(p.className.endsWith('mt-space-md')).toBe(true)
  })
})
