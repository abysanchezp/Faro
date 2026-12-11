import type { TablerIcon } from '@tabler/icons-react'
import type { HTMLAttributes, ReactNode } from 'react'

// Los colores, medidas, radios, textos y la sombra salen de los tokens de componente de
// tokens/tokens.json (component.card). La tabla de clases está en docs/tokens.md.

// Nombres de props y de variantes según docs/prop-map.md.
type Variante = 'primary' | 'secondary' | 'ghost'

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Título de la tarjeta. Se pinta como encabezado del nivel de headingLevel. */
  heading?: ReactNode
  /**
   * No se usa: el título de la tarjeta va en heading. (Declarado para que TypeScript lo rechace
   * y nadie lo confunda con el título: en HTML, title es el texto que aparece al dejar el ratón encima.)
   */
  title?: never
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
  /**
   * Aspecto de la tarjeta. Por defecto, 'secondary'.
   * primary: con sombra (la que más destaca). secondary: con borde. ghost: con fondo gris suave.
   */
  variant?: Variante
}

const variantes: Record<Variante, string> = {
  secondary: 'border-solid border-width-card-border-width border-card-border-neutral bg-card-background-neutral',
  primary: 'bg-card-background-neutral shadow-card-elevation',
  ghost: 'bg-card-background-neutral-subtle',
}

export function Card({
  heading,
  description,
  icon: Icono,
  footer,
  variant = 'secondary',
  headingLevel = 3,
  className = '',
  children,
  ...resto
}: CardProps) {
  const tieneCabecera = heading || description || Icono
  const Encabezado = `h${headingLevel}` as const

  return (
    <article
      className={`flex flex-col gap-card-gap-content rounded-card-radius p-card-padding text-card-text-neutral ${variantes[variant]} ${className}`}
      {...resto}
    >
      {tieneCabecera && (
        <header className="flex items-start gap-card-gap-header">
          {Icono && (
            <span className="flex size-card-icon-container-size shrink-0 items-center justify-center rounded-card-radius-icon bg-card-background-brand-subtle text-card-icon-brand">
              <Icono aria-hidden="true" className="size-card-icon-size stroke-width-card-icon-stroke" />
            </span>
          )}
          <div className="flex flex-col gap-card-gap-title">
            {heading && <Encabezado className="text-card-title">{heading}</Encabezado>}
            {description && <p className="text-card-description text-card-text-neutral-subtle">{description}</p>}
          </div>
        </header>
      )}

      {children && <div>{children}</div>}

      {footer && <footer className="flex flex-wrap items-center gap-card-gap-footer">{footer}</footer>}
    </article>
  )
}
