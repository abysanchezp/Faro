import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Textarea } from '@/components'

// Lógica de Textarea según contracts/textarea.json: qué hace cada prop y cada estado.
// El teclado, el foco visible, la zona táctil y el panel de accesibilidad se prueban en Storybook.

describe('Textarea', () => {
  describe('label', () => {
    it('es la etiqueta visible y el nombre del área de texto', () => {
      render(<Textarea label="Notas" />)
      const field = screen.getByRole('textbox', { name: 'Notas' })
      expect(field.tagName).toBe('TEXTAREA')
    })

    it('avisa en la consola si está vacía', () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {})
      render(<Textarea label="" />)
      expect(error).toHaveBeenCalledWith(expect.stringContaining('Faro · Textarea'))
    })

    it('TypeScript rechaza aria-label y aria-labelledby, que taparían la etiqueta', () => {
      // Estas líneas solo compilan si TypeScript da error: lo comprueba npm run build.
      // @ts-expect-error El nombre del área de texto es su label.
      void (<Textarea label="Notas" aria-label="Otro nombre" />)
      // @ts-expect-error El nombre del área de texto es su label.
      void (<Textarea label="Notas" aria-labelledby="otro" />)
      expect(true).toBe(true)
    })
  })

  describe('id', () => {
    it('sin id, crea uno para unir la etiqueta y el área de texto', () => {
      render(<Textarea label="Notas" />)
      expect(screen.getByLabelText('Notas').id).not.toBe('')
    })

    it('con id, usa ese', () => {
      render(<Textarea label="Notas" id="notas" />)
      expect(screen.getByLabelText('Notas')).toHaveAttribute('id', 'notas')
    })
  })

  describe('rows', () => {
    it('son 4 por defecto', () => {
      render(<Textarea label="Notas" />)
      expect(screen.getByLabelText('Notas')).toHaveAttribute('rows', '4')
    })

    it('se puede cambiar', () => {
      render(<Textarea label="Notas" rows={8} />)
      expect(screen.getByLabelText('Notas')).toHaveAttribute('rows', '8')
    })
  })

  describe('hint', () => {
    it('se une al área de texto con aria-describedby', () => {
      render(<Textarea label="Mensaje" hint="Te responderá en menos de 24 horas." />)
      expect(screen.getByLabelText('Mensaje')).toHaveAccessibleDescription('Te responderá en menos de 24 horas.')
    })

    it('sin hint ni error, no tiene descripción', () => {
      render(<Textarea label="Mensaje" />)
      expect(screen.getByLabelText('Mensaje')).not.toHaveAttribute('aria-describedby')
    })
  })

  describe('invalid (estado invalid)', () => {
    it('marca el área de texto con aria-invalid y pinta el borde de error', () => {
      render(<Textarea label="Notas" invalid />)
      const field = screen.getByLabelText('Notas')
      expect(field).toHaveAttribute('aria-invalid', 'true')
      expect(field).toHaveClass('border-textarea-border-error')
      expect(field).not.toHaveClass('border-textarea-border-neutral')
    })

    it('sin invalid, no hay aria-invalid y el borde es el neutro', () => {
      render(<Textarea label="Notas" />)
      const field = screen.getByLabelText('Notas')
      expect(field).not.toHaveAttribute('aria-invalid')
      expect(field).toHaveClass('border-textarea-border-neutral')
    })
  })

  describe('errorMessage', () => {
    it('con invalid, sustituye a la ayuda, se une al área de texto y se anuncia (role="alert")', () => {
      render(<Textarea label="Notas" invalid hint="Opcional." errorMessage="Escribe al menos una frase." />)
      expect(screen.getByRole('alert')).toHaveTextContent('Escribe al menos una frase.')
      expect(screen.getByLabelText('Notas')).toHaveAccessibleDescription('Escribe al menos una frase.')
      expect(screen.queryByText('Opcional.')).toBeNull()
    })

    it('lleva un icono de alerta decorativo', () => {
      render(<Textarea label="Notas" invalid errorMessage="Escribe al menos una frase." />)
      const icon = screen.getByRole('alert').querySelector('svg')
      expect(icon).toHaveClass('tabler-icon-alert-circle')
      expect(icon).toHaveAttribute('aria-hidden', 'true')
    })

    it('sin invalid, no se muestra y la consola avisa', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<Textarea label="Notas" errorMessage="Escribe al menos una frase." />)
      expect(screen.queryByText('Escribe al menos una frase.')).toBeNull()
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('invalid'))
    })

    it('al pasar de ayuda a error, el mensaje es un elemento nuevo (para que se anuncie)', () => {
      const { rerender } = render(<Textarea label="Notas" hint="Opcional." />)
      const hint = screen.getByText('Opcional.')
      rerender(<Textarea label="Notas" hint="Opcional." invalid errorMessage="Escribe algo." />)
      expect(screen.getByRole('alert')).not.toBe(hint)
    })
  })

  describe('placeholder, maxLength, value y onChange', () => {
    it('placeholder y maxLength pasan al área de texto', () => {
      render(<Textarea label="Notas" placeholder="Cómo te has sentido hoy" maxLength={200} />)
      const field = screen.getByLabelText('Notas')
      expect(field).toHaveAttribute('placeholder', 'Cómo te has sentido hoy')
      expect(field).toHaveAttribute('maxLength', '200')
    })

    it('onChange recibe cada cambio y value lo controla la pantalla', async () => {
      function Controlled() {
        const [value, setValue] = useState('')
        return <Textarea label="Notas" value={value} onChange={(event) => setValue(event.target.value.slice(0, 5))} />
      }
      render(<Controlled />)
      await userEvent.type(screen.getByLabelText('Notas'), 'Muy bien')
      expect(screen.getByLabelText('Notas')).toHaveValue('Muy b')
    })
  })

  describe('disabled (estado disabled)', () => {
    it('desactiva el área de texto, no deja escribir ni cambiar el alto', async () => {
      render(<Textarea label="Notas" disabled defaultValue="Hola" />)
      const field = screen.getByLabelText('Notas')
      expect(field).toBeDisabled()
      expect(field).toHaveClass('disabled:resize-none')
      await userEvent.type(field, 'x')
      expect(field).toHaveValue('Hola')
    })
  })

  describe('className', () => {
    it('va en el contenedor de fuera, no en el área de texto', () => {
      const { container } = render(<Textarea label="Notas" className="mt-space-lg" />)
      expect(container.firstElementChild).toHaveClass('mt-space-lg')
      expect(screen.getByLabelText('Notas')).not.toHaveClass('mt-space-lg')
    })
  })
})
