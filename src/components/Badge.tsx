import type { TablerIcon } from '@tabler/icons-react'
import type { HTMLAttributes, ReactNode } from 'react'

// Los colores, medidas, radios y textos salen de los tokens de componente de
// tokens/tokens.json (component.badge). La tabla de clases está en docs/tokens.md.

type Color = 'gray' | 'teal' | 'green' | 'amber' | 'red' | 'blue'
type Variante = 'soft' | 'solid' | 'outline'
type Tamano = 'sm' | 'md'

// Badge no es un control: no acepta onClick ni tabIndex, para que nadie la haga clicable
// sin que se pueda usar con el teclado (reglas 2 y 5 de docs/accesibilidad.md).
// Si algo tiene que pulsarse, es un Button.
export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'onClick' | 'tabIndex'> {
  /** Color de la etiqueta. Por defecto, 'gray'. */
  color?: Color
  /** Aspecto de la etiqueta. Por defecto, 'soft'. */
  variant?: Variante
  /** Tamaño de la etiqueta. Por defecto, 'md'. */
  size?: Tamano
  /** Icono de Tabler opcional delante del texto. Es decorativo: el lector de pantalla no lo lee. */
  icon?: TablerIcon
  /**
   * Texto de la etiqueta. Obligatorio: el icono está oculto para el lector de pantalla,
   * así que una etiqueta sin texto no le diría nada.
   */
  children: ReactNode
}

// Las clases van escritas enteras para que Tailwind las encuentre.
// Cada color de la prop color usa los tokens de su rol semántico:
// gray → neutral, teal → brand, green → success, amber → warning, red → error y blue → info.
const colores: Record<Color, Record<Variante, { etiqueta: string; icono: string }>> = {
  gray: {
    soft: { etiqueta: 'bg-badge-background-neutral-subtle text-badge-text-neutral', icono: 'text-badge-icon-neutral' },
    solid: { etiqueta: 'bg-badge-background-neutral-inverted text-badge-text-neutral-inverted', icono: 'text-badge-icon-neutral-inverted' },
    outline: { etiqueta: 'border-solid border-width-badge-border-width border-badge-border-neutral text-badge-text-neutral', icono: 'text-badge-icon-neutral' },
  },
  teal: {
    soft: { etiqueta: 'bg-badge-background-brand-subtle text-badge-text-brand', icono: 'text-badge-icon-brand' },
    solid: { etiqueta: 'bg-badge-background-brand text-badge-text-brand-inverted', icono: 'text-badge-icon-brand-inverted' },
    outline: { etiqueta: 'border-solid border-width-badge-border-width border-badge-border-brand text-badge-text-brand', icono: 'text-badge-icon-brand' },
  },
  green: {
    soft: { etiqueta: 'bg-badge-background-success-subtle text-badge-text-success', icono: 'text-badge-icon-success' },
    solid: { etiqueta: 'bg-badge-background-success text-badge-text-success-inverted', icono: 'text-badge-icon-success-inverted' },
    outline: { etiqueta: 'border-solid border-width-badge-border-width border-badge-border-success text-badge-text-success', icono: 'text-badge-icon-success' },
  },
  amber: {
    soft: { etiqueta: 'bg-badge-background-warning-subtle text-badge-text-warning', icono: 'text-badge-icon-warning' },
    solid: { etiqueta: 'bg-badge-background-warning text-badge-text-warning-inverted', icono: 'text-badge-icon-warning-inverted' },
    outline: { etiqueta: 'border-solid border-width-badge-border-width border-badge-border-warning text-badge-text-warning', icono: 'text-badge-icon-warning' },
  },
  red: {
    soft: { etiqueta: 'bg-badge-background-error-subtle text-badge-text-error', icono: 'text-badge-icon-error' },
    solid: { etiqueta: 'bg-badge-background-error text-badge-text-error-inverted', icono: 'text-badge-icon-error-inverted' },
    outline: { etiqueta: 'border-solid border-width-badge-border-width border-badge-border-error text-badge-text-error', icono: 'text-badge-icon-error' },
  },
  blue: {
    soft: { etiqueta: 'bg-badge-background-info-subtle text-badge-text-info', icono: 'text-badge-icon-info' },
    solid: { etiqueta: 'bg-badge-background-info text-badge-text-info-inverted', icono: 'text-badge-icon-info-inverted' },
    outline: { etiqueta: 'border-solid border-width-badge-border-width border-badge-border-info text-badge-text-info', icono: 'text-badge-icon-info' },
  },
}

// La altura sale del interlineado del texto (text-badge); no hay altura fija.
const tamanos: Record<Tamano, { etiqueta: string; icono: number }> = {
  sm: { etiqueta: 'gap-badge-gap px-badge-padding-x-sm', icono: 12 },
  md: { etiqueta: 'gap-badge-gap px-badge-padding-x-md', icono: 14 },
}

export function Badge({
  color = 'gray',
  variant = 'soft',
  size = 'md',
  icon: Icono,
  className = '',
  children,
  ...resto
}: BadgeProps) {
  const { etiqueta, icono } = tamanos[size]
  const estilo = colores[color][variant]

  return (
    <span
      className={`inline-flex items-center rounded-badge-radius text-badge whitespace-nowrap ${estilo.etiqueta} ${etiqueta} ${className}`}
      {...resto}
    >
      {Icono && <Icono size={icono} stroke={2} aria-hidden="true" className={estilo.icono} />}
      {children}
    </span>
  )
}
