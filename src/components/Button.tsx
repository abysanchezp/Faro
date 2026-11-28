import { IconLoader2, type TablerIcon } from '@tabler/icons-react'
import type { ButtonHTMLAttributes } from 'react'

// Colores provisionales de la paleta de Tailwind: todavía no son tokens de Faro.

type Variante = 'solid' | 'soft' | 'outline' | 'ghost' | 'danger'
type Tamano = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Aspecto del botón. Por defecto, 'solid'. */
  variant?: Variante
  /** Tamaño del botón. Por defecto, 'md'. */
  size?: Tamano
  /** Icono de Tabler opcional, por ejemplo IconPlus. */
  icon?: TablerIcon
  /** Lado en el que va el icono. Por defecto, 'left'. */
  iconPosition?: 'left' | 'right'
  /** Si es true, el botón ocupa todo el ancho disponible. */
  fullWidth?: boolean
  /** Si es true, muestra un icono girando y desactiva el botón. */
  loading?: boolean
}

const variantes: Record<Variante, string> = {
  solid: 'bg-teal-700 text-white hover:bg-teal-800 active:bg-teal-900',
  soft: 'bg-teal-50 text-teal-800 hover:bg-teal-100 active:bg-teal-200',
  outline: 'border border-teal-700 text-teal-800 hover:bg-teal-50 active:bg-teal-100',
  ghost: 'text-teal-800 hover:bg-teal-50 active:bg-teal-100',
  danger: 'bg-red-700 text-white hover:bg-red-800 active:bg-red-900',
}

const tamanos: Record<Tamano, { boton: string; icono: number }> = {
  sm: { boton: 'h-8 gap-1.5 px-3 text-sm', icono: 16 },
  md: { boton: 'h-10 gap-2 px-4 text-base', icono: 18 },
  lg: { boton: 'h-12 gap-2 px-5 text-lg', icono: 20 },
}

export function Button({
  variant = 'solid',
  size = 'md',
  icon: Icono,
  iconPosition = 'left',
  fullWidth = false,
  loading = false,
  disabled,
  type = 'button',
  className = '',
  children,
  ...resto
}: ButtonProps) {
  const { boton, icono } = tamanos[size]
  const IconoVisible = loading ? IconLoader2 : Icono

  const icon = IconoVisible && (
    <IconoVisible
      size={icono}
      stroke={2}
      aria-hidden="true"
      className={loading ? 'animate-spin' : undefined}
    />
  )

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={[
        'inline-flex items-center justify-center rounded-lg font-medium transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600',
        'disabled:cursor-not-allowed disabled:opacity-50',
        variantes[variant],
        boton,
        fullWidth ? 'w-full' : '',
        className,
      ].join(' ')}
      {...resto}
    >
      {iconPosition === 'left' && icon}
      {children}
      {iconPosition === 'right' && icon}
    </button>
  )
}
