import type { HTMLAttributes, ReactNode } from 'react'

// El tamaño, el interlineado, el peso y el color salen de los tokens de componente de
// tokens/tokens.json (component.text). La tabla de clases está en docs/tokens.md.

type Variant = 'primary' | 'secondary'
type Size = 'sm' | 'md'

// Nombres de props y de variantes según docs/prop-map.md.
export interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  /** Peso del texto: primary (el principal) o secondary (el secundario, más suave). Por defecto, 'primary'. */
  variant?: Variant
  /** Estilo del texto: md (cuerpo, body) o sm (nota, caption). Los dos miden 16 px. Por defecto, 'md'. */
  size?: Size
  /** El texto del párrafo. */
  children: ReactNode
}

// Las clases van escritas enteras para que Tailwind las encuentre.
// Cada clase text-text-<size> pone el tamaño, el interlineado y el peso de su token.
const sizeClasses: Record<Size, string> = {
  sm: 'text-text-sm',
  md: 'text-text-md',
}

const variantClasses: Record<Variant, string> = {
  primary: 'text-text-text-neutral',
  secondary: 'text-text-text-neutral-subtle',
}

export function Text({ variant = 'primary', size = 'md', className = '', children, ...rest }: TextProps) {
  // Un párrafo vacío ('' o solo espacios) no lo puede detectar TypeScript: se avisa al desarrollar.
  if (import.meta.env.DEV && typeof children === 'string' && !children.trim()) {
    console.error('Faro · Text: el párrafo está vacío. Escribe el texto o quita el componente.')
  }

  return (
    <p className={`${sizeClasses[size]} ${variantClasses[variant]} ${className}`} {...rest}>
      {children}
    </p>
  )
}
