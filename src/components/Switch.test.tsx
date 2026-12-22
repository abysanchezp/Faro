import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Switch } from '@/components'

// Lógica de Switch según contracts/switch.json: qué hace cada prop y cada estado.
// El teclado, el foco visible, la zona táctil y el panel de accesibilidad se prueban en Storybook.

const LABEL = 'Recordatorios de la medicación'

/** El carril que rodea la casilla: lleva el fondo, el borde y el anillo de foco. */
const track = (control: HTMLElement) => control.parentElement as HTMLElement

describe('Switch', () => {
  describe('label', () => {
    it('es el texto visible y el nombre accesible del interruptor', () => {
      render(<Switch label={LABEL} />)
      const control = screen.getByRole('switch', { name: LABEL })
      expect(control).toHaveAttribute('type', 'checkbox')
      expect(control.closest('label')).toHaveTextContent(LABEL)
    })

    it('un clic en el texto también lo cambia', async () => {
      render(<Switch label={LABEL} />)
      await userEvent.click(screen.getByText(LABEL))
      expect(screen.getByRole('switch')).toBeChecked()
    })

    it('avisa en la consola si está vacío', () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {})
      render(<Switch label="  " />)
      expect(error).toHaveBeenCalledWith(expect.stringContaining('Faro · Switch'))
      error.mockRestore()
    })

    it('TypeScript rechaza aria-label y aria-labelledby, que taparían el texto', () => {
      // Estas líneas solo compilan si TypeScript da error: lo comprueba npm run build.
      // @ts-expect-error El nombre del interruptor es su label.
      void (<Switch label={LABEL} aria-label="Otro nombre" />)
      // @ts-expect-error El nombre del interruptor es su label.
      void (<Switch label={LABEL} aria-labelledby="otro" />)
      // @ts-expect-error label es obligatorio.
      void (<Switch />)
      expect(true).toBe(true)
    })
  })

  describe('checked y onChange', () => {
    it('está desactivado por defecto, con el círculo a la izquierda', () => {
      render(<Switch label={LABEL} />)
      const control = screen.getByRole('switch')
      expect(control).not.toBeChecked()
      expect(track(control)).toHaveClass('justify-start', 'bg-switch-background-neutral', 'border-switch-border-neutral')
    })

    it('con checked, está activado y el carril se pinta con el color de marca al estarlo', () => {
      render(<Switch label={LABEL} checked onChange={() => {}} />)
      const control = screen.getByRole('switch')
      expect(control).toBeChecked()
      expect(track(control)).toHaveClass('has-checked:justify-end', 'has-checked:bg-switch-background-brand')
    })

    it('controlado: onChange recibe el valor nuevo y la pantalla decide', async () => {
      const onChange = vi.fn()
      function Controlled() {
        const [checked, setChecked] = useState(false)
        return (
          <Switch
            label={LABEL}
            checked={checked}
            onChange={(event) => {
              onChange(event.target.checked)
              setChecked(event.target.checked)
            }}
          />
        )
      }
      render(<Controlled />)
      await userEvent.click(screen.getByRole('switch'))
      expect(onChange).toHaveBeenLastCalledWith(true)
      expect(screen.getByRole('switch')).toBeChecked()
      await userEvent.click(screen.getByRole('switch'))
      expect(onChange).toHaveBeenLastCalledWith(false)
      expect(screen.getByRole('switch')).not.toBeChecked()
    })

    it('con checked y sin cambiar el valor en onChange, no cambia', async () => {
      render(<Switch label={LABEL} checked={false} onChange={() => {}} />)
      await userEvent.click(screen.getByRole('switch'))
      expect(screen.getByRole('switch')).not.toBeChecked()
    })
  })

  describe('defaultChecked', () => {
    it('empieza activado y se cambia sin que la pantalla lo controle', async () => {
      render(<Switch label={LABEL} defaultChecked />)
      const control = screen.getByRole('switch')
      expect(control).toBeChecked()
      await userEvent.click(control)
      expect(control).not.toBeChecked()
    })
  })

  describe('disabled', () => {
    it('es false por defecto', () => {
      render(<Switch label={LABEL} />)
      expect(screen.getByRole('switch')).toBeEnabled()
    })

    it('no se puede cambiar, conserva su valor y pinta todo desactivado', async () => {
      const onChange = vi.fn()
      render(<Switch label={LABEL} disabled defaultChecked onChange={onChange} />)
      const control = screen.getByRole('switch')
      expect(control).toBeDisabled()
      await userEvent.click(control)
      expect(control).toBeChecked()
      expect(onChange).not.toHaveBeenCalled()
      expect(track(control)).toHaveClass('bg-switch-background-neutral-disabled', 'border-switch-border-neutral-disabled')
      expect(screen.getByText(LABEL)).toHaveClass('text-switch-text-neutral-disabled')
      expect(control.closest('label')).toHaveClass('cursor-not-allowed')
    })

    it('sin disabled, el carril cambia con el ratón encima', () => {
      render(<Switch label={LABEL} />)
      expect(track(screen.getByRole('switch'))).toHaveClass('group-hover/switch:border-switch-border-neutral-hover')
    })

    it('con disabled, el carril no cambia con el ratón encima', () => {
      render(<Switch label={LABEL} disabled />)
      expect(track(screen.getByRole('switch')).className).not.toContain('hover')
    })
  })

  describe('focus-visible', () => {
    it('el carril pinta el anillo de foco doble cuando la casilla tiene el foco del teclado', () => {
      render(<Switch label={LABEL} />)
      expect(track(screen.getByRole('switch'))).toHaveClass('has-focus-visible:focus-ring-switch')
    })
  })

  describe('thumb', () => {
    it('es decorativo: está oculto para el lector de pantalla', () => {
      render(<Switch label={LABEL} />)
      const thumb = track(screen.getByRole('switch')).querySelector('span')
      expect(thumb).toHaveAttribute('aria-hidden', 'true')
    })
  })

  describe('name, id y className', () => {
    it('name e id van en la casilla, y className en el contenedor de fuera', () => {
      render(<Switch label={LABEL} name="reminders" id="reminders" className="mt-space-md" />)
      const control = screen.getByRole('switch')
      expect(control).toHaveAttribute('name', 'reminders')
      expect(control).toHaveAttribute('id', 'reminders')
      expect(control.closest('label')).toHaveClass('mt-space-md')
    })
  })
})
