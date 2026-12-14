import { IconMail } from '@tabler/icons-react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Input } from '@/components'

// Lógica de Input según contracts/input.json: qué hace cada prop y cada estado.
// El teclado, el foco visible, la zona táctil y el panel de accesibilidad se prueban en Storybook.

/** La caja que rodea el campo: lleva el borde, el fondo y el tamaño. */
const box = (field: HTMLElement) => field.parentElement as HTMLElement

describe('Input', () => {
  describe('label', () => {
    it('es la etiqueta visible y el nombre del campo', () => {
      render(<Input label="Nombre" />)
      expect(screen.getByRole('textbox', { name: 'Nombre' })).toBeInTheDocument()
      expect(screen.getByText('Nombre').tagName).toBe('LABEL')
    })

    it('avisa en la consola si está vacía', () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {})
      render(<Input label="  " />)
      expect(error).toHaveBeenCalledWith(expect.stringContaining('Faro · Input'))
    })

    it('TypeScript rechaza aria-label y aria-labelledby, que taparían la etiqueta', () => {
      // Estas líneas solo compilan si TypeScript da error: lo comprueba npm run build.
      // @ts-expect-error El nombre del campo es su label.
      void (<Input label="Nombre" aria-label="Otro nombre" />)
      // @ts-expect-error El nombre del campo es su label.
      void (<Input label="Nombre" aria-labelledby="otro" />)
      // @ts-expect-error label es obligatorio.
      void (<Input />)
      expect(true).toBe(true)
    })
  })

  describe('id', () => {
    it('sin id, crea uno para unir la etiqueta y el campo', () => {
      render(<Input label="Nombre" />)
      const field = screen.getByLabelText('Nombre')
      expect(field.id).not.toBe('')
    })

    it('con id, usa ese', () => {
      render(<Input label="Nombre" id="nombre" />)
      expect(screen.getByLabelText('Nombre')).toHaveAttribute('id', 'nombre')
    })
  })

  describe('hint', () => {
    it('se muestra debajo y se une al campo con aria-describedby', () => {
      render(<Input label="Correo" hint="No lo compartiremos con nadie." />)
      expect(screen.getByLabelText('Correo')).toHaveAccessibleDescription('No lo compartiremos con nadie.')
    })

    it('sin hint ni error, el campo no tiene descripción', () => {
      render(<Input label="Correo" />)
      expect(screen.getByLabelText('Correo')).not.toHaveAttribute('aria-describedby')
    })
  })

  describe('invalid (estado invalid)', () => {
    it('marca el campo con aria-invalid y pinta el borde de error', () => {
      render(<Input label="Peso" invalid />)
      const field = screen.getByLabelText('Peso')
      expect(field).toHaveAttribute('aria-invalid', 'true')
      expect(box(field)).toHaveClass('border-input-border-error')
    })

    it('sin invalid, no hay aria-invalid ni borde de error', () => {
      render(<Input label="Peso" />)
      const field = screen.getByLabelText('Peso')
      expect(field).not.toHaveAttribute('aria-invalid')
      expect(box(field)).not.toHaveClass('border-input-border-error')
    })

    it('sin errorMessage, sigue mostrando la ayuda', () => {
      render(<Input label="Nombre" invalid hint="Solo letras y espacios." />)
      expect(screen.getByLabelText('Nombre')).toHaveAccessibleDescription('Solo letras y espacios.')
      expect(screen.queryByRole('alert')).toBeNull()
    })
  })

  describe('errorMessage', () => {
    it('con invalid, sustituye a la ayuda, se une al campo y se anuncia (role="alert")', () => {
      render(<Input label="Peso" invalid hint="En kilos." errorMessage="Escribe un peso mayor que 0." />)
      const alert = screen.getByRole('alert')
      expect(alert).toHaveTextContent('Escribe un peso mayor que 0.')
      expect(screen.getByLabelText('Peso')).toHaveAccessibleDescription('Escribe un peso mayor que 0.')
      expect(screen.queryByText('En kilos.')).toBeNull()
    })

    it('lleva un icono de alerta decorativo', () => {
      render(<Input label="Peso" invalid errorMessage="Escribe un peso." />)
      const icon = screen.getByRole('alert').querySelector('svg')
      expect(icon).toHaveClass('tabler-icon-alert-circle')
      expect(icon).toHaveAttribute('aria-hidden', 'true')
    })

    it('sin invalid, no se muestra y la consola avisa', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      render(<Input label="Peso" errorMessage="Escribe un peso." />)
      expect(screen.queryByText('Escribe un peso.')).toBeNull()
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('invalid'))
    })

    it('al pasar de ayuda a error, el mensaje es un elemento nuevo (para que se anuncie)', () => {
      const { rerender } = render(<Input label="Peso" hint="En kilos." />)
      const hint = screen.getByText('En kilos.')
      rerender(<Input label="Peso" hint="En kilos." invalid errorMessage="Escribe un peso." />)
      expect(screen.getByRole('alert')).not.toBe(hint)
    })
  })

  describe('iconStart', () => {
    it('pinta el icono dentro de la caja, delante del campo, oculto al lector', () => {
      render(<Input label="Correo" iconStart={IconMail} />)
      const field = screen.getByLabelText('Correo')
      const icon = box(field).firstElementChild
      expect(icon).toHaveClass('tabler-icon-mail')
      expect(icon).toHaveAttribute('aria-hidden', 'true')
    })
  })

  describe('size', () => {
    it("es 'md' por defecto", () => {
      render(<Input label="Nombre" />)
      expect(box(screen.getByLabelText('Nombre'))).toHaveClass('h-input-height-md')
    })

    it.each(['sm', 'md', 'lg'] as const)("'%s' toma su altura de los tokens y no pasa al atributo size de HTML", (size) => {
      render(<Input label="Nombre" size={size} />)
      const field = screen.getByLabelText('Nombre')
      expect(box(field)).toHaveClass(`h-input-height-${size}`)
      expect(field).not.toHaveAttribute('size')
    })
  })

  describe('la caja', () => {
    it('un clic en la caja (fuera del campo) pone el foco en el campo', async () => {
      render(<Input label="Correo" iconStart={IconMail} />)
      const field = screen.getByLabelText('Correo')
      await userEvent.click(box(field).querySelector('svg') as Element)
      expect(field).toHaveFocus()
    })
  })

  describe('type, placeholder, value y onChange', () => {
    it('pasan al campo', () => {
      render(<Input label="Correo" type="email" placeholder="nombre@correo.com" />)
      const field = screen.getByLabelText('Correo')
      expect(field).toHaveAttribute('type', 'email')
      expect(field).toHaveAttribute('placeholder', 'nombre@correo.com')
    })

    it('onChange recibe cada cambio y value lo controla la pantalla', async () => {
      function Controlled() {
        const [value, setValue] = useState('')
        return <Input label="Nombre" value={value} onChange={(event) => setValue(event.target.value.toUpperCase())} />
      }
      render(<Controlled />)
      await userEvent.type(screen.getByLabelText('Nombre'), 'ana')
      expect(screen.getByLabelText('Nombre')).toHaveValue('ANA')
    })
  })

  describe('disabled (estado disabled)', () => {
    it('desactiva el campo y no deja escribir', async () => {
      render(<Input label="Nombre" disabled defaultValue="Ana" />)
      const field = screen.getByLabelText('Nombre')
      expect(field).toBeDisabled()
      await userEvent.type(field, 'x')
      expect(field).toHaveValue('Ana')
    })
  })

  describe('className', () => {
    it('va en el contenedor de fuera, no en el campo', () => {
      const { container } = render(<Input label="Nombre" className="mt-space-lg" />)
      expect(container.firstElementChild).toHaveClass('mt-space-lg')
      expect(screen.getByLabelText('Nombre')).not.toHaveClass('mt-space-lg')
    })
  })
})
