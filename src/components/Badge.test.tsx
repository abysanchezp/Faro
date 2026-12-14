import { IconCheck } from '@tabler/icons-react'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Badge } from '@/components'

// Lógica de Badge según contracts/badge.json: qué hace cada prop.
// El panel de accesibilidad se prueba en Storybook.

const COLORS = ['neutral', 'brand', 'success', 'warning', 'error', 'info'] as const

describe('Badge', () => {
  describe('children', () => {
    it('pinta el texto', () => {
      render(<Badge>Completado</Badge>)
      expect(screen.getByText('Completado').tagName).toBe('SPAN')
    })
  })

  describe('color y variant', () => {
    it("son 'neutral' y 'ghost' por defecto: fondo gris suave", () => {
      render(<Badge>Pendiente</Badge>)
      expect(screen.getByText('Pendiente')).toHaveClass('bg-badge-background-neutral-subtle', 'text-badge-text-neutral')
    })

    // neutral primary usa el fondo inverted (no hay background.neutral fuerte).
    const strong = (color: string) => (color === 'neutral' ? 'neutral-inverted' : color)

    it.each(COLORS)("color '%s' con variant 'ghost': fondo suave y texto del rol", (color) => {
      render(
        <Badge color={color} variant="ghost">
          Etiqueta
        </Badge>,
      )
      expect(screen.getByText('Etiqueta')).toHaveClass(`bg-badge-background-${color}-subtle`, `text-badge-text-${color}`)
    })

    it.each(COLORS)("color '%s' con variant 'primary': fondo fuerte y texto inverted", (color) => {
      render(
        <Badge color={color} variant="primary">
          Etiqueta
        </Badge>,
      )
      expect(screen.getByText('Etiqueta')).toHaveClass(`bg-badge-background-${strong(color)}`, `text-badge-text-${color}-inverted`)
    })

    it.each(COLORS)("color '%s' con variant 'secondary': solo borde del rol", (color) => {
      render(
        <Badge color={color} variant="secondary">
          Etiqueta
        </Badge>,
      )
      const badge = screen.getByText('Etiqueta')
      expect(badge).toHaveClass(`border-badge-border-${color}`, `text-badge-text-${color}`)
      expect(badge.className).not.toMatch(/(^| )bg-/)
    })
  })

  describe('size', () => {
    it("es 'md' por defecto", () => {
      render(<Badge>Etiqueta</Badge>)
      expect(screen.getByText('Etiqueta')).toHaveClass('px-badge-padding-x-md')
    })

    it.each(['sm', 'md'] as const)("'%s' toma su relleno de los tokens", (size) => {
      render(<Badge size={size}>Etiqueta</Badge>)
      expect(screen.getByText('Etiqueta')).toHaveClass(`px-badge-padding-x-${size}`)
    })
  })

  describe('iconStart', () => {
    it('va delante del texto, del color del rol y oculto al lector', () => {
      render(
        <Badge color="success" iconStart={IconCheck}>
          Completado
        </Badge>,
      )
      const icon = screen.getByText('Completado').firstElementChild
      expect(icon).toHaveClass('tabler-icon-check', 'text-badge-icon-success')
      expect(icon).toHaveAttribute('aria-hidden', 'true')
    })
  })

  describe('className', () => {
    it('se añade sin quitar sus clases', () => {
      render(<Badge className="ml-space-sm">Etiqueta</Badge>)
      expect(screen.getByText('Etiqueta')).toHaveClass('ml-space-sm', 'rounded-badge-radius')
    })
  })

  it('TypeScript rechaza que se pueda pulsar y los valores que no existen', () => {
    // Estas líneas solo compilan si TypeScript da error: lo comprueba npm run build.
    // @ts-expect-error Badge no es un control: lo que se pulsa es un Button.
    void (<Badge onClick={() => {}}>Etiqueta</Badge>)
    // @ts-expect-error Badge no recibe el foco.
    void (<Badge tabIndex={0}>Etiqueta</Badge>)
    // @ts-expect-error Badge no tiene la variante error: es color="error".
    void (<Badge variant="error">Etiqueta</Badge>)
    // @ts-expect-error Los colores son roles, no nombres de la paleta.
    void (<Badge color="teal">Etiqueta</Badge>)
    expect(true).toBe(true)
  })
})
