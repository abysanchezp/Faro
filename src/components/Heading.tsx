import type { HTMLAttributes, ReactNode } from 'react'

// El tamaño, el interlineado, el peso y el color salen de los tokens de componente de
// tokens/tokens.json (component.heading). La tabla de clases está en docs/tokens.md.

type Level = 1 | 2 | 3 | 4 | 5 | 6
type Size = 'sm' | 'md' | 'lg'

// Nombres de props y de variantes según docs/prop-map.md.
export interface HeadingProps extends Omit<HTMLAttributes<HTMLHeadingElement>, 'title'> {
  /**
   * Nivel del encabezado (<h1> a <h6>), según la estructura de la pantalla: 1 para su título
   * y uno más por cada sección que va dentro de otra. Obligatorio, para que siempre se elija.
   * No cambia el tamaño: eso es size.
   */
  level: Level
  /** Tamaño del texto: sm (title), md (heading) o lg (display). Por defecto, 'md'. */
  size?: Size
  /** El texto del título. */
  children: ReactNode
  /** No se acepta: el texto del título va en children (title es un atributo de HTML con otro significado). */
  title?: never
}

// Las clases van escritas enteras para que Tailwind las encuentre.
// Cada clase text-heading-<size> pone el tamaño, el interlineado y el peso de su token.
const sizeClasses: Record<Size, string> = {
  sm: 'text-heading-sm',
  md: 'text-heading-md',
  lg: 'text-heading-lg',
}

export function Heading({ level, size = 'md', className = '', children, ...rest }: HeadingProps) {
  // Un título vacío ('' o solo espacios) no lo puede detectar TypeScript: se avisa al desarrollar.
  if (import.meta.env.DEV && typeof children === 'string' && !children.trim()) {
    console.error('Faro · Heading: el título está vacío. Escribe el texto que nombra la pantalla o la sección.')
  }
  const Tag = `h${level}` as const

  return (
    <Tag className={`${sizeClasses[size]} text-heading-text-neutral ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
