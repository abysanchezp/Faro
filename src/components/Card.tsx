import type { TablerIcon } from '@tabler/icons-react'
import type { HTMLAttributes, ReactNode } from 'react'

// Colores provisionales de la paleta de Tailwind: todavía no son tokens de Faro.

type Variante = 'outlined' | 'elevated' | 'filled'

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Título de la tarjeta. */
  title?: ReactNode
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
  outlined: 'border border-gray-200 bg-white',
  elevated: 'bg-white shadow-md',
  filled: 'bg-teal-50',
}

export function Card({
  title,
  description,
  icon: Icono,
  footer,
  variant = 'outlined',
  className = '',
  children,
  ...resto
}: CardProps) {
  const tieneCabecera = title || description || Icono

  return (
    <article
      className={`flex flex-col gap-4 rounded-2xl p-5 text-gray-900 ${variantes[variant]} ${className}`}
      {...resto}
    >
      {tieneCabecera && (
        <header className="flex items-start gap-3">
          {Icono && (
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-800">
              <Icono size={22} stroke={1.75} aria-hidden="true" />
            </span>
          )}
          <div className="flex flex-col gap-1">
            {title && <h3 className="text-lg font-semibold">{title}</h3>}
            {description && <p className="text-sm text-gray-600">{description}</p>}
          </div>
        </header>
      )}

      {children && <div>{children}</div>}

      {footer && <footer className="flex flex-wrap items-center gap-2">{footer}</footer>}
    </article>
  )
}
