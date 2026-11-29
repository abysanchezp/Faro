import type { TablerIcon } from '@tabler/icons-react'
import type { HTMLAttributes } from 'react'

// Colores provisionales de la paleta de Tailwind: todavía no son tokens de Faro.

type Color = 'gray' | 'teal' | 'green' | 'amber' | 'red' | 'blue' | 'violet'
type Variante = 'soft' | 'solid' | 'outline'
type Tamano = 'sm' | 'md'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Color de la etiqueta. Por defecto, 'gray'. */
  color?: Color
  /** Aspecto de la etiqueta. Por defecto, 'soft'. */
  variant?: Variante
  /** Tamaño de la etiqueta. Por defecto, 'md'. */
  size?: Tamano
  /** Icono de Tabler opcional delante del texto. */
  icon?: TablerIcon
}

// Las clases van escritas enteras para que Tailwind las encuentre.
const colores: Record<Color, Record<Variante, string>> = {
  gray: {
    soft: 'bg-gray-100 text-gray-800',
    solid: 'bg-gray-700 text-white',
    outline: 'border border-gray-400 text-gray-800',
  },
  teal: {
    soft: 'bg-teal-100 text-teal-900',
    solid: 'bg-teal-700 text-white',
    outline: 'border border-teal-600 text-teal-800',
  },
  green: {
    soft: 'bg-green-100 text-green-900',
    solid: 'bg-green-700 text-white',
    outline: 'border border-green-600 text-green-800',
  },
  amber: {
    soft: 'bg-amber-100 text-amber-900',
    solid: 'bg-amber-600 text-white',
    outline: 'border border-amber-600 text-amber-800',
  },
  red: {
    soft: 'bg-red-100 text-red-900',
    solid: 'bg-red-700 text-white',
    outline: 'border border-red-600 text-red-800',
  },
  blue: {
    soft: 'bg-blue-100 text-blue-900',
    solid: 'bg-blue-700 text-white',
    outline: 'border border-blue-600 text-blue-800',
  },
  violet: {
    soft: 'bg-violet-100 text-violet-900',
    solid: 'bg-violet-700 text-white',
    outline: 'border border-violet-600 text-violet-800',
  },
}

const tamanos: Record<Tamano, { etiqueta: string; icono: number }> = {
  sm: { etiqueta: 'h-5 gap-1 px-2 text-xs', icono: 12 },
  md: { etiqueta: 'h-6 gap-1 px-2.5 text-sm', icono: 14 },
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

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium whitespace-nowrap ${colores[color][variant]} ${etiqueta} ${className}`}
      {...resto}
    >
      {Icono && <Icono size={icono} stroke={2} aria-hidden="true" />}
      {children}
    </span>
  )
}
