import type { TablerIcon } from '@tabler/icons-react'
import type { HTMLAttributes, ReactNode } from 'react'

// Los colores, medidas, radios y textos salen de los tokens de componente de
// tokens/tokens.json (component.badge). La tabla de clases está en docs/tokens.md.

type Color = 'neutral' | 'brand' | 'success' | 'warning' | 'error' | 'info'
type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md'

// Nombres de props y de variantes según docs/prop-map.md.
// Badge no es un control: no acepta onClick ni tabIndex, para que nadie la haga clicable
// sin que se pueda usar con el teclado (reglas 2 y 5 de docs/accesibilidad.md).
// Si algo tiene que pulsarse, es un Button.
export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'onClick' | 'tabIndex'> {
  /** Rol de color de la etiqueta: el mismo nombre que sus tokens. Por defecto, 'neutral'. */
  color?: Color
  /**
   * Aspecto de la etiqueta. Por defecto, 'ghost'. El color lo da color; variant solo cambia cómo se pinta:
   * primary: fondo fuerte con texto blanco. secondary: solo borde. ghost: fondo suave.
   */
  variant?: Variant
  /** Tamaño de la etiqueta. Por defecto, 'md'. */
  size?: Size
  /** Icono de Tabler opcional delante del texto. Es decorativo: el lector de pantalla no lo lee. */
  iconStart?: TablerIcon
  /**
   * Texto de la etiqueta. Obligatorio: el icono está oculto para el lector de pantalla,
   * así que una etiqueta sin texto no le diría nada.
   */
  children: ReactNode
}

// Las clases van escritas enteras para que Tailwind las encuentre.
// Cada valor de la prop color es un rol semántico y usa los tokens de ese mismo rol
// (por ejemplo, color="success" usa component.badge.*.success).
const colorClasses: Record<Color, Record<Variant, { label: string; icon: string }>> = {
  neutral: {
    ghost: { label: 'bg-badge-background-neutral-subtle text-badge-text-neutral', icon: 'text-badge-icon-neutral' },
    primary: { label: 'bg-badge-background-neutral-inverted text-badge-text-neutral-inverted', icon: 'text-badge-icon-neutral-inverted' },
    secondary: { label: 'border-solid border-width-badge-border-width border-badge-border-neutral text-badge-text-neutral', icon: 'text-badge-icon-neutral' },
  },
  brand: {
    ghost: { label: 'bg-badge-background-brand-subtle text-badge-text-brand', icon: 'text-badge-icon-brand' },
    primary: { label: 'bg-badge-background-brand text-badge-text-brand-inverted', icon: 'text-badge-icon-brand-inverted' },
    secondary: { label: 'border-solid border-width-badge-border-width border-badge-border-brand text-badge-text-brand', icon: 'text-badge-icon-brand' },
  },
  success: {
    ghost: { label: 'bg-badge-background-success-subtle text-badge-text-success', icon: 'text-badge-icon-success' },
    primary: { label: 'bg-badge-background-success text-badge-text-success-inverted', icon: 'text-badge-icon-success-inverted' },
    secondary: { label: 'border-solid border-width-badge-border-width border-badge-border-success text-badge-text-success', icon: 'text-badge-icon-success' },
  },
  warning: {
    ghost: { label: 'bg-badge-background-warning-subtle text-badge-text-warning', icon: 'text-badge-icon-warning' },
    primary: { label: 'bg-badge-background-warning text-badge-text-warning-inverted', icon: 'text-badge-icon-warning-inverted' },
    secondary: { label: 'border-solid border-width-badge-border-width border-badge-border-warning text-badge-text-warning', icon: 'text-badge-icon-warning' },
  },
  error: {
    ghost: { label: 'bg-badge-background-error-subtle text-badge-text-error', icon: 'text-badge-icon-error' },
    primary: { label: 'bg-badge-background-error text-badge-text-error-inverted', icon: 'text-badge-icon-error-inverted' },
    secondary: { label: 'border-solid border-width-badge-border-width border-badge-border-error text-badge-text-error', icon: 'text-badge-icon-error' },
  },
  info: {
    ghost: { label: 'bg-badge-background-info-subtle text-badge-text-info', icon: 'text-badge-icon-info' },
    primary: { label: 'bg-badge-background-info text-badge-text-info-inverted', icon: 'text-badge-icon-info-inverted' },
    secondary: { label: 'border-solid border-width-badge-border-width border-badge-border-info text-badge-text-info', icon: 'text-badge-icon-info' },
  },
}

// La altura sale del interlineado del texto (text-badge); no hay altura fija.
const sizeClasses: Record<Size, string> = {
  sm: 'gap-badge-gap px-badge-padding-x-sm',
  md: 'gap-badge-gap px-badge-padding-x-md',
}

export function Badge({
  color = 'neutral',
  variant = 'ghost',
  size = 'md',
  iconStart: Icon,
  className = '',
  children,
  ...rest
}: BadgeProps) {
  const sizeClass = sizeClasses[size]
  const colorClass = colorClasses[color][variant]

  return (
    <span
      className={`inline-flex items-center rounded-badge-radius text-badge whitespace-nowrap ${colorClass.label} ${sizeClass} ${className}`}
      {...rest}
    >
      {Icon && <Icon aria-hidden="true" className={`size-badge-icon-size shrink-0 stroke-width-badge-icon-stroke ${colorClass.icon}`} />}
      {children}
    </span>
  )
}
