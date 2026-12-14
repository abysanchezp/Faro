import { IconArrowRight, IconPlus, IconTrash } from '@tabler/icons-react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from '@/components'

// Lógica de Button según contracts/button.json: qué hace cada prop y cada estado.
// El teclado, el foco visible, la zona táctil y el panel de accesibilidad se prueban en Storybook.

/** Iconos de Tabler dentro del botón, en orden. Tabler les pone la clase tabler-icon-<nombre>. */
const icons = (button: HTMLElement) => [...button.querySelectorAll('svg')].map((svg) => svg.getAttribute('class') ?? '')

describe('Button', () => {
  describe('children', () => {
    it('pinta el texto, que es su nombre accesible', () => {
      render(<Button>Guardar</Button>)
      expect(screen.getByRole('button', { name: 'Guardar' })).toBeInTheDocument()
    })

    it('avisa en la consola si el texto está vacío', () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {})
      render(<Button> </Button>)
      expect(error).toHaveBeenCalledWith(expect.stringContaining('Faro · Button'))
    })
  })

  describe('variant', () => {
    it("es 'primary' por defecto: fondo de marca", () => {
      render(<Button>Guardar</Button>)
      expect(screen.getByRole('button')).toHaveClass('bg-button-background-brand')
    })

    it.each([
      ['primary', 'bg-button-background-brand'],
      ['secondary', 'border-button-border-brand'],
      ['ghost', 'text-button-text-brand'],
      ['error', 'bg-button-background-error'],
    ] as const)("'%s' usa sus tokens (%s)", (variant, className) => {
      render(<Button variant={variant}>Guardar</Button>)
      expect(screen.getByRole('button')).toHaveClass(className)
    })

    it("'ghost' no tiene fondo ni borde en reposo", () => {
      render(<Button variant="ghost">Guardar</Button>)
      const className = screen.getByRole('button').className
      expect(className).not.toMatch(/(^| )bg-/)
      expect(className).not.toMatch(/(^| )border-button/)
    })
  })

  describe('size', () => {
    it("es 'md' por defecto", () => {
      render(<Button>Guardar</Button>)
      expect(screen.getByRole('button')).toHaveClass('h-button-height-md')
    })

    it.each(['sm', 'md', 'lg'] as const)("'%s' toma su altura de los tokens", (size) => {
      render(<Button size={size}>Guardar</Button>)
      expect(screen.getByRole('button')).toHaveClass(`h-button-height-${size}`, `px-button-padding-x-${size}`)
    })
  })

  describe('iconStart e iconEnd', () => {
    it('iconStart va delante del texto y iconEnd detrás', () => {
      render(
        <Button iconStart={IconPlus} iconEnd={IconArrowRight}>
          Añadir
        </Button>,
      )
      const button = screen.getByRole('button')
      const [first, last] = [button.firstElementChild, button.lastElementChild]
      expect(first).toHaveClass('tabler-icon-plus')
      expect(last).toHaveClass('tabler-icon-arrow-right')
    })

    it('los iconos son decorativos: están ocultos al lector y no cambian el nombre', () => {
      render(<Button iconStart={IconPlus}>Añadir</Button>)
      const button = screen.getByRole('button', { name: 'Añadir' })
      expect(button.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    })
  })

  describe('iconOnly, icon y aria-label', () => {
    it('muestra solo el icono, con aria-label como nombre y como title', () => {
      render(<Button iconOnly icon={IconTrash} aria-label="Borrar" />)
      const button = screen.getByRole('button', { name: 'Borrar' })
      expect(button).toHaveAttribute('title', 'Borrar')
      expect(button.textContent).toBe('')
      expect(icons(button)).toEqual([expect.stringContaining('tabler-icon-trash')])
    })

    it('es cuadrado: ancho y alto del tamaño elegido', () => {
      render(<Button iconOnly icon={IconTrash} aria-label="Borrar" size="lg" />)
      expect(screen.getByRole('button')).toHaveClass('size-button-height-lg')
      expect(screen.getByRole('button')).not.toHaveClass('px-button-padding-x-lg')
    })

    it('avisa en la consola si el aria-label está vacío', () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {})
      render(<Button iconOnly icon={IconTrash} aria-label="" />)
      expect(error).toHaveBeenCalledWith(expect.stringContaining('aria-label'))
    })

    it('TypeScript rechaza las combinaciones que no tienen sentido', () => {
      // Estas líneas solo compilan si TypeScript da error: lo comprueba npm run build.
      // @ts-expect-error Un botón con texto no lleva icon: su icono va en iconStart o iconEnd.
      void (<Button icon={IconPlus}>Añadir</Button>)
      // @ts-expect-error Un botón con texto no lleva aria-label: su nombre es su texto.
      void (<Button aria-label="Añadir">Añadir</Button>)
      // @ts-expect-error Un botón de solo icono necesita aria-label.
      void (<Button iconOnly icon={IconTrash} />)
      // @ts-expect-error Un botón de solo icono no lleva iconStart.
      void (<Button iconOnly icon={IconTrash} iconStart={IconPlus} aria-label="Borrar" />)
      expect(true).toBe(true)
    })
  })

  describe('fullWidth', () => {
    it('ocupa todo el ancho', () => {
      render(<Button fullWidth>Guardar</Button>)
      expect(screen.getByRole('button')).toHaveClass('w-full')
    })

    it('no se aplica a un botón de solo icono', () => {
      render(<Button fullWidth iconOnly icon={IconTrash} aria-label="Borrar" />)
      expect(screen.getByRole('button')).not.toHaveClass('w-full')
    })
  })

  describe('isLoading (estado loading)', () => {
    it('bloquea el botón con aria-disabled y aria-busy, sin el atributo disabled (no pierde el foco)', () => {
      render(<Button isLoading>Guardar</Button>)
      const button = screen.getByRole('button')
      expect(button).toHaveAttribute('aria-disabled', 'true')
      expect(button).toHaveAttribute('aria-busy', 'true')
      expect(button).not.toHaveAttribute('disabled')
    })

    it('no llama a onClick', async () => {
      const onClick = vi.fn()
      render(
        <Button isLoading onClick={onClick}>
          Guardar
        </Button>,
      )
      await userEvent.click(screen.getByRole('button'))
      expect(onClick).not.toHaveBeenCalled()
    })

    it('no envía el formulario en el que está', async () => {
      const onSubmit = vi.fn((event: SubmitEvent) => event.preventDefault())
      render(
        <form onSubmit={(event) => onSubmit(event.nativeEvent as SubmitEvent)}>
          <Button type="submit" isLoading>
            Enviar
          </Button>
        </form>,
      )
      await userEvent.click(screen.getByRole('button'))
      expect(onSubmit).not.toHaveBeenCalled()
    })

    it('sin icono, añade la rueda delante del texto', () => {
      render(<Button isLoading>Guardar</Button>)
      const button = screen.getByRole('button')
      expect(button.firstElementChild).toHaveClass('tabler-icon-loader-2', 'animate-button-spinner')
    })

    it('sustituye al icono de delante', () => {
      render(
        <Button isLoading iconStart={IconPlus} iconEnd={IconArrowRight}>
          Añadir
        </Button>,
      )
      const list = icons(screen.getByRole('button'))
      expect(list[0]).toContain('tabler-icon-loader-2')
      expect(list[1]).toContain('tabler-icon-arrow-right')
      expect(list.join(' ')).not.toContain('tabler-icon-plus')
    })

    it('si solo hay icono detrás, lo sustituye a él', () => {
      render(
        <Button isLoading iconEnd={IconArrowRight}>
          Seguir
        </Button>,
      )
      const button = screen.getByRole('button')
      expect(button.lastElementChild).toHaveClass('tabler-icon-loader-2')
      expect(icons(button)).toHaveLength(1)
    })

    it('en un botón de solo icono, la rueda sustituye al icono', () => {
      render(<Button isLoading iconOnly icon={IconTrash} aria-label="Borrar" />)
      expect(icons(screen.getByRole('button'))).toEqual([expect.stringContaining('tabler-icon-loader-2')])
    })
  })

  describe('disabled (estado disabled)', () => {
    it('desactiva el botón y no llama a onClick', async () => {
      const onClick = vi.fn()
      render(
        <Button disabled onClick={onClick}>
          Guardar
        </Button>,
      )
      const button = screen.getByRole('button')
      expect(button).toBeDisabled()
      await userEvent.click(button)
      expect(onClick).not.toHaveBeenCalled()
    })
  })

  describe('type', () => {
    it("es 'button' por defecto, para no enviar formularios sin querer", () => {
      render(<Button>Guardar</Button>)
      expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
    })

    it("con 'submit' envía el formulario", async () => {
      const onSubmit = vi.fn((event: SubmitEvent) => event.preventDefault())
      render(
        <form onSubmit={(event) => onSubmit(event.nativeEvent as SubmitEvent)}>
          <Button type="submit">Enviar</Button>
        </form>,
      )
      await userEvent.click(screen.getByRole('button'))
      expect(onSubmit).toHaveBeenCalledOnce()
    })
  })

  describe('onClick', () => {
    it('se llama al pulsar', async () => {
      const onClick = vi.fn()
      render(<Button onClick={onClick}>Guardar</Button>)
      await userEvent.click(screen.getByRole('button'))
      expect(onClick).toHaveBeenCalledOnce()
    })
  })

  describe('className y atributos de HTML', () => {
    it('añade className sin quitar sus clases y pasa el resto de atributos', () => {
      render(
        <Button className="mt-space-lg" data-testid="guardar">
          Guardar
        </Button>,
      )
      const button = screen.getByTestId('guardar')
      expect(button).toHaveClass('mt-space-lg', 'bg-button-background-brand')
    })
  })
})
