import type { TablerIcon } from '@tabler/icons-react'
import type { HTMLAttributes, ReactNode } from 'react'

// Los colores, medidas, radios y textos salen de los tokens de componente de
// tokens/tokens.json (component.badge). La tabla de clases está en docs/tokens.md.

type Color = 'neutral' | 'brand' | 'success' | 'warning' | 'error' | 'info'
type Variante = 'primary' | 'secondary' | 'ghost'
type Tamano = 'sm' | 'md'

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
  variant?: Variante
  /** Tamaño de la etiqueta. Por defecto, 'md'. */
  size?: Tamano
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
const colores: Record<Color, Record<Variante, { etiqueta: string; icono: string }>> = {
  neutral: {
    ghost: { etiqueta: 'bg-badge-background-neutral-subtle text-badge-text-neutral', icono: 'text-badge-icon-neutral' },
    primary: { etiqueta: 'bg-badge-background-neutral-inverted text-badge-text-neutral-inverted', icono: 'text-badge-icon-neutral-inverted' },
    secondary: { etiqueta: 'border-solid border-width-badge-border-width border-badge-border-neutral text-badge-text-neutral', icono: 'text-badge-icon-neutral' },
  },
  brand: {
    ghost: { etiqueta: 'bg-badge-background-brand-subtle text-badge-text-brand', icono: 'text-badge-icon-brand' },
    primary: { etiqueta: 'bg-badge-background-brand text-badge-text-brand-inverted', icono: 'text-badge-icon-brand-inverted' },
    secondary: { etiqueta: 'border-solid border-width-badge-border-width border-badge-border-brand text-badge-text-brand', icono: 'text-badge-icon-brand' },
  },
  success: {
    ghost: { etiqueta: 'bg-badge-background-success-subtle text-badge-text-success', icono: 'text-badge-icon-success' },
    primary: { etiqueta: 'bg-badge-background-success text-badge-text-success-inverted', icono: 'text-badge-icon-success-inverted' },
    secondary: { etiqueta: 'border-solid border-width-badge-border-width border-badge-border-success text-badge-text-success', icono: 'text-badge-icon-success' },
  },
  warning: {
    ghost: { etiqueta: 'bg-badge-background-warning-subtle text-badge-text-warning', icono: 'text-badge-icon-warning' },
    primary: { etiqueta: 'bg-badge-background-warning text-badge-text-warning-inverted', icono: 'text-badge-icon-warning-inverted' },
    secondary: { etiqueta: 'border-solid border-width-badge-border-width border-badge-border-warning text-badge-text-warning', icono: 'text-badge-icon-warning' },
  },
  error: {
    ghost: { etiqueta: 'bg-badge-background-error-subtle text-badge-text-error', icono: 'text-badge-icon-error' },
    primary: { etiqueta: 'bg-badge-background-error text-badge-text-error-inverted', icono: 'text-badge-icon-error-inverted' },
    secondary: { etiqueta: 'border-solid border-width-badge-border-width border-badge-border-error text-badge-text-error', icono: 'text-badge-icon-error' },
  },
  info: {
    ghost: { etiqueta: 'bg-badge-background-info-subtle text-badge-text-info', icono: 'text-badge-icon-info' },
    primary: { etiqueta: 'bg-badge-background-info text-badge-text-info-inverted', icono: 'text-badge-icon-info-inverted' },
    secondary: { etiqueta: 'border-solid border-width-badge-border-width border-badge-border-info text-badge-text-info', icono: 'text-badge-icon-info' },
  },
}

// La altura sale del interlineado del texto (text-badge); no hay altura fija.
const tamanos: Record<Tamano, string> = {
  sm: 'gap-badge-gap px-badge-padding-x-sm',
  md: 'gap-badge-gap px-badge-padding-x-md',
}

export function Badge({
  color = 'neutral',
  variant = 'ghost',
  size = 'md',
  iconStart: Icono,
  className = '',
  children,
  ...resto
}: BadgeProps) {
  const etiqueta = tamanos[size]
  const estilo = colores[color][variant]

  return (
    <span
      className={`inline-flex items-center rounded-badge-radius text-badge whitespace-nowrap ${estilo.etiqueta} ${etiqueta} ${className}`}
      {...resto}
    >
      {Icono && <Icono aria-hidden="true" className={`size-badge-icon-size shrink-0 stroke-width-badge-icon-stroke ${estilo.icono}`} />}
      {children}
    </span>
  )
}
