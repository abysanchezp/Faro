import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Heading } from '@/components'

// Lógica de Heading según contracts/heading.json: qué hace cada prop.
// El panel de accesibilidad y el teclado se prueban en Storybook.

describe('Heading', () => {
  afterEach(() => vi.restoreAllMocks())

  describe('level', () => {
    it.each([1, 2, 3, 4, 5, 6] as const)('level %i pinta un <h%i>', (level) => {
      render(<Heading level={level}>Tus citas</Heading>)
      const heading = screen.getByRole('heading', { level, name: 'Tus citas' })
      expect(heading.tagName).toBe(`H${level}`)
    })

    it('no cambia el tamaño: level 1 y level 3 con el mismo size llevan la misma clase', () => {
      render(
        <>
          <Heading level={1}>Uno</Heading>
          <Heading level={3}>Tres</Heading>
        </>,
      )
      expect(screen.getByText('Uno')).toHaveClass('text-heading-md')
      expect(screen.getByText('Tres')).toHaveClass('text-heading-md')
    })
  })

  describe('size', () => {
    it("es 'md' por defecto", () => {
      render(<Heading level={2}>Esta semana</Heading>)
      expect(screen.getByText('Esta semana')).toHaveClass('text-heading-md')
    })

    it.each(['sm', 'md', 'lg'] as const)("size '%s' usa sus tokens (text-heading-%s)", (size) => {
      render(
        <Heading level={2} size={size}>
          Esta semana
        </Heading>,
      )
      expect(screen.getByText('Esta semana')).toHaveClass(`text-heading-${size}`)
    })

    it('no cambia el nivel', () => {
      render(
        <Heading level={2} size="lg">
          Esta semana
        </Heading>,
      )
      expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument()
    })
  })

  describe('children', () => {
    it('pinta el texto del título, con el color de sus tokens', () => {
      render(<Heading level={1}>Tus citas</Heading>)
      expect(screen.getByText('Tus citas')).toHaveClass('text-heading-text-neutral')
    })

    it('avisa en la consola si el título está vacío', () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {})
      render(<Heading level={1}> </Heading>)
      expect(error).toHaveBeenCalledWith(expect.stringContaining('Faro · Heading'))
    })
  })

  describe('id y className', () => {
    it('pasa el id al encabezado, para enlazarlo con aria-labelledby', () => {
      render(
        <Heading level={2} id="this-week">
          Esta semana
        </Heading>,
      )
      expect(screen.getByRole('heading')).toHaveAttribute('id', 'this-week')
    })

    it('añade className al final, para colocarlo', () => {
      render(
        <Heading level={2} className="self-start">
          Esta semana
        </Heading>,
      )
      expect(screen.getByRole('heading')).toHaveClass('text-heading-md', 'text-heading-text-neutral', 'self-start')
    })
  })
})
