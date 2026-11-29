import { IconLoader2, type TablerIcon } from '@tabler/icons-react'
import type { ButtonHTMLAttributes } from 'react'

// Los colores de solid y danger son tokens de Faro definidos en src/index.css
// (primary y danger). El resto siguen siendo provisionales de la paleta de Tailwind.

type Variante = 'solid' | 'soft' | 'outline' | 'ghost' | 'danger'
type Tamano = 'sm' | 'md' | 'lg'

interface PropsComunes extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Aspecto del botón. Por defecto, 'solid'. */
  variant?: Variante
  /** Tamaño del botón. Por defecto, 'md'. */
  size?: Tamano
  /** Lado en el que va el icono. Por defecto, 'left'. No se usa con iconOnly. */
  iconPosition?: 'left' | 'right'
  /** Si es true, el botón ocupa todo el ancho disponible. */
  fullWidth?: boolean
  /** Si es true, muestra un icono girando y desactiva el botón. */
  loading?: boolean
}

interface ConTexto {
  /** Si es true, el botón muestra solo el icono, sin texto. */
  iconOnly?: false
  /** Icono de Tabler opcional, por ejemplo IconPlus. */
  icon?: TablerIcon
}

interface SoloIcono {
  /** Si es true, el botón muestra solo el icono, sin texto. */
  iconOnly: true
  /** Icono de Tabler. Obligatorio cuando el botón es solo icono. */
  icon: TablerIcon
  /**
   * Texto que leen los lectores de pantalla y que aparece al pasar el ratón.
   * Obligatorio cuando el botón es solo icono, porque no tiene texto visible.
   */
  'aria-label': string
}

export type ButtonProps = PropsComunes & (ConTexto | SoloIcono)

const variantes: Record<Variante, string> = {
  solid: 'bg-primary text-white hover:bg-primary-hover active:bg-primary-active',
  soft: 'bg-teal-50 text-teal-800 hover:bg-teal-100 active:bg-teal-200',
  outline: 'border border-teal-700 text-teal-800 hover:bg-teal-50 active:bg-teal-100',
  ghost: 'text-teal-800 hover:bg-teal-50 active:bg-teal-100',
  danger: 'bg-danger text-white hover:bg-danger-hover active:bg-danger-active',
}

const tamanos: Record<Tamano, { conTexto: string; soloIcono: string; icono: number }> = {
  sm: { conTexto: 'h-8 gap-1.5 px-3.5 text-sm', soloIcono: 'size-8', icono: 16 },
  md: { conTexto: 'h-10 gap-2 px-5 text-base', soloIcono: 'size-10', icono: 18 },
  lg: { conTexto: 'h-12 gap-2 px-6 text-lg', soloIcono: 'size-12', icono: 20 },
}

export function Button({
  variant = 'solid',
  size = 'md',
  icon: Icono,
  iconPosition = 'left',
  iconOnly = false,
  fullWidth = false,
  loading = false,
  disabled,
  type = 'button',
  className = '',
  children,
  ...resto
}: ButtonProps) {
  const { conTexto, soloIcono, icono } = tamanos[size]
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
      title={iconOnly ? resto['aria-label'] : undefined}
      className={[
        'inline-flex shrink-0 items-center justify-center rounded-full font-medium transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600',
        'disabled:cursor-not-allowed disabled:opacity-50',
        variantes[variant],
        iconOnly ? soloIcono : conTexto,
        fullWidth && !iconOnly ? 'w-full' : '',
        className,
      ].join(' ')}
      {...resto}
    >
      {iconOnly ? (
        icon
      ) : (
        <>
          {iconPosition === 'left' && icon}
          {children}
          {iconPosition === 'right' && icon}
        </>
      )}
    </button>
  )
}
