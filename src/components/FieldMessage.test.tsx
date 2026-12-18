import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { FieldMessage } from '@/components'

// Lógica de FieldMessage según contracts/fieldmessage.json: qué hace cada prop.
// El panel de accesibilidad se prueba en Storybook.

describe('FieldMessage', () => {
  describe('children', () => {
    it('pinta el texto en un párrafo', () => {
      render(<FieldMessage>No lo compartiremos con nadie.</FieldMessage>)
      expect(screen.getByText('No lo compartiremos con nadie.').tagName).toBe('P')
    })
  })

  describe('color', () => {
    it("es 'neutral' por defecto: la ayuda, en gris, sin icono y sin anunciarse", () => {
      render(<FieldMessage>En kilos.</FieldMessage>)
      const message = screen.getByText('En kilos.')
      expect(message).toHaveClass('text-field-message-text-neutral', 'text-field-message', 'gap-field-message-gap')
      expect(message.querySelector('svg')).toBeNull()
      expect(screen.queryByRole('alert')).toBeNull()
    })

    it("'error': en rojo y anunciado al lector de pantalla (role=\"alert\")", () => {
      render(<FieldMessage color="error">Escribe un peso mayor que 0.</FieldMessage>)
      const alert = screen.getByRole('alert')
      expect(alert).toHaveTextContent('Escribe un peso mayor que 0.')
      expect(alert).toHaveClass('text-field-message-text-error')
    })

    it("'error' lleva un icono de alerta decorativo", () => {
      render(<FieldMessage color="error">Escribe un peso.</FieldMessage>)
      const icon = screen.getByRole('alert').querySelector('svg')
      expect(icon).toHaveClass('tabler-icon-alert-circle', 'size-field-message-icon-size', 'text-field-message-icon-error')
      expect(icon).toHaveAttribute('aria-hidden', 'true')
    })
  })

  describe('id', () => {
    it('lo lleva el párrafo, para que el campo lo enlace con aria-describedby', () => {
      render(<FieldMessage id="peso-mensaje">En kilos.</FieldMessage>)
      expect(screen.getByText('En kilos.')).toHaveAttribute('id', 'peso-mensaje')
    })
  })

  describe('className', () => {
    it('se añade al final de las clases del componente', () => {
      render(<FieldMessage className="mt-space-sm">En kilos.</FieldMessage>)
      expect(screen.getByText('En kilos.')).toHaveClass('text-field-message', 'mt-space-sm')
    })
  })
})
