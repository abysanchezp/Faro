import { IconBarbell } from '@tabler/icons-react'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Button, Card } from '@/components'

// Lógica de Card según contracts/card.json: qué hace cada prop.
// El teclado, la zona táctil y el panel de accesibilidad se prueban en Storybook.

describe('Card', () => {
  it('es un <article>', () => {
    render(<Card heading="Fuerza">Contenido</Card>)
    expect(screen.getByRole('article')).toBeInTheDocument()
  })

  describe('heading y headingLevel', () => {
    it('el título es un h3 por defecto', () => {
      render(<Card heading="Fuerza" />)
      expect(screen.getByRole('heading', { name: 'Fuerza', level: 3 })).toBeInTheDocument()
    })

    it.each([2, 3, 4, 5, 6] as const)('headingLevel %i cambia el nivel del encabezado', (level) => {
      render(<Card heading="Fuerza" headingLevel={level} />)
      expect(screen.getByRole('heading', { name: 'Fuerza', level })).toBeInTheDocument()
    })

    it('TypeScript rechaza title y niveles que no existen', () => {
      // Estas líneas solo compilan si TypeScript da error: lo comprueba npm run build.
      // @ts-expect-error El título va en heading.
      void (<Card title="Fuerza" />)
      // @ts-expect-error El nivel va de 2 a 6.
      void (<Card heading="Fuerza" headingLevel={1} />)
      expect(true).toBe(true)
    })
  })

  describe('description', () => {
    it('pinta el texto bajo el título, en gris', () => {
      render(<Card heading="Fuerza" description="30 minutos" />)
      expect(screen.getByText('30 minutos')).toHaveClass('text-card-text-neutral-subtle')
    })
  })

  describe('details', () => {
    it('pinta los datos de apoyo bajo la descripción, en gris y con el estilo de nota', () => {
      render(<Card heading="Revisión" description="Jueves, 10:30" details="Centro de salud Norte" />)
      const details = screen.getByText('Centro de salud Norte')
      expect(details.tagName).toBe('P')
      expect(details).toHaveClass('text-card-details', 'text-card-text-neutral-subtle')
      expect(screen.getByText('Jueves, 10:30').nextElementSibling).toBe(details)
    })

    it('basta para que haya cabecera', () => {
      render(<Card details="Centro de salud Norte" />)
      expect(screen.getByRole('article').querySelector('header')).not.toBeNull()
    })

    it('sin details no hay segunda línea', () => {
      render(<Card heading="Fuerza" description="30 minutos" />)
      expect(screen.getByRole('article').querySelectorAll('header p')).toHaveLength(1)
    })
  })

  describe('icon', () => {
    it('pinta el icono en la cabecera, oculto al lector', () => {
      render(<Card heading="Fuerza" icon={IconBarbell} />)
      const icon = screen.getByRole('article').querySelector('header svg')
      expect(icon).toHaveClass('tabler-icon-barbell')
      expect(icon).toHaveAttribute('aria-hidden', 'true')
    })
  })

  describe('cabecera', () => {
    it('sin heading, description ni icon, no hay cabecera', () => {
      render(<Card>Contenido</Card>)
      expect(screen.getByRole('article').querySelector('header')).toBeNull()
    })
  })

  describe('children', () => {
    it('pinta el contenido', () => {
      render(<Card heading="Fuerza">3 series de 10</Card>)
      expect(screen.getByText('3 series de 10')).toBeInTheDocument()
    })
  })

  describe('footer', () => {
    it('pinta el pie dentro de un <footer>', () => {
      render(<Card heading="Fuerza" footer={<Button>Empezar</Button>} />)
      const button = screen.getByRole('button', { name: 'Empezar' })
      expect(button.closest('footer')).not.toBeNull()
    })

    it('sin footer, no hay pie', () => {
      render(<Card heading="Fuerza" />)
      expect(screen.getByRole('article').querySelector('footer')).toBeNull()
    })
  })

  describe('variant', () => {
    it("es 'secondary' por defecto: con borde", () => {
      render(<Card heading="Fuerza" />)
      expect(screen.getByRole('article')).toHaveClass('border-card-border-neutral')
    })

    it.each([
      ['primary', 'shadow-card-elevation'],
      ['secondary', 'border-card-border-neutral'],
      ['ghost', 'bg-card-background-neutral-subtle'],
    ] as const)("'%s' usa sus tokens (%s)", (variant, className) => {
      render(<Card heading="Fuerza" variant={variant} />)
      expect(screen.getByRole('article')).toHaveClass(className)
    })
  })

  describe('className', () => {
    it('se añade sin quitar sus clases', () => {
      render(<Card heading="Fuerza" className="mt-space-lg" />)
      expect(screen.getByRole('article')).toHaveClass('mt-space-lg', 'p-card-padding')
    })
  })
})
