import type { TablerIcon } from '@tabler/icons-react'
import type { HTMLAttributes, ReactNode } from 'react'

// Los colores, medidas, radios, textos y la sombra salen de los tokens de componente de
// tokens/tokens.json (component.card). La tabla de clases está en docs/tokens.md.
// Excepción: el tamaño del cuadro del icono (size-10) todavía no tiene token.

type Variante = 'outlined' | 'elevated' | 'filled'

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Título de la tarjeta. */
  title?: ReactNode
  /**
   * Nivel de encabezado del título: h2, h3, h4, h5 o h6. Por defecto, 3.
   * Elígelo por la estructura de la pantalla, no por el tamaño (el tamaño lo dan los tokens):
   * un nivel más que el encabezado bajo el que va la tarjeta (regla 4 de docs/accesibilidad.md).
   */
  headingLevel?: 2 | 3 | 4 | 5 | 6
  /** Texto corto bajo el título. */
  description?: ReactNode
  /** Icono de Tabler opcional junto al título. */
  icon?: TablerIcon
  /** Contenido de la parte inferior, por ejemplo botones. */
  footer?: ReactNode
  /** Aspecto de la tarjeta. Por defecto, 'outlined'. */
  variant?: Variante
}

const variantes: Record<Variante, string> = {
  outlined: 'border-solid border-width-card-border-width border-card-border-neutral bg-card-background-neutral',
  elevated: 'bg-card-background-neutral shadow-card-elevation',
  filled: 'bg-card-background-neutral-subtle',
}

export function Card({
  title,
  description,
  icon: Icono,
  footer,
  variant = 'outlined',
  headingLevel = 3,
  className = '',
  children,
  ...resto
}: CardProps) {
  const tieneCabecera = title || description || Icono
  const Encabezado = `h${headingLevel}` as const

  return (
    <article
      className={`flex flex-col gap-card-gap-content rounded-card-radius p-card-padding text-card-text-neutral ${variantes[variant]} ${className}`}
      {...resto}
    >
      {tieneCabecera && (
        <header className="flex items-start gap-card-gap-header">
          {Icono && (
            <span className="flex size-10 shrink-0 items-center justify-center rounded-card-radius-icon bg-card-background-brand-subtle text-card-icon-brand">
              <Icono size={22} stroke={1.75} aria-hidden="true" />
            </span>
          )}
          <div className="flex flex-col gap-card-gap-title">
            {title && <Encabezado className="text-card-title">{title}</Encabezado>}
            {description && <p className="text-card-description text-card-text-neutral-subtle">{description}</p>}
          </div>
        </header>
      )}

      {children && <div>{children}</div>}

      {footer && <footer className="flex flex-wrap items-center gap-card-gap-footer">{footer}</footer>}
    </article>
  )
}
