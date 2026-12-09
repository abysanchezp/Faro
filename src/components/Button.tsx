import { IconLoader2, type TablerIcon } from '@tabler/icons-react'
import type { ButtonHTMLAttributes } from 'react'

// Todos los colores, medidas, radios y textos salen de los tokens de componente
// de tokens/tokens.json (component.button). La tabla de clases está en docs/tokens.md.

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

// Los cambios con el ratón (hover) y al pulsar (active) solo se aplican si el botón está activo.
const variantes: Record<Variante, { boton: string; icono: string }> = {
  solid: {
    boton:
      'bg-button-background-brand text-button-text-brand-inverted enabled:hover:bg-button-background-brand-hover enabled:active:bg-button-background-brand-pressed disabled:bg-button-background-neutral-disabled',
    icono: 'text-button-icon-brand-inverted',
  },
  soft: {
    boton:
      'bg-button-background-brand-subtle text-button-text-brand enabled:hover:bg-button-background-brand-subtle-hover enabled:active:bg-button-background-brand-subtle-pressed disabled:bg-button-background-neutral-disabled',
    icono: 'text-button-icon-brand',
  },
  outline: {
    boton:
      'border-solid border-width-button-border-width border-button-border-brand text-button-text-brand enabled:hover:bg-button-background-neutral-hover enabled:active:bg-button-background-neutral-pressed disabled:border-button-border-neutral-disabled',
    icono: 'text-button-icon-brand',
  },
  ghost: {
    boton:
      'text-button-text-brand enabled:hover:bg-button-background-neutral-hover enabled:active:bg-button-background-neutral-pressed',
    icono: 'text-button-icon-brand',
  },
  danger: {
    boton:
      'bg-button-background-error text-button-text-error-inverted enabled:hover:bg-button-background-error-hover enabled:active:bg-button-background-error-pressed disabled:bg-button-background-neutral-disabled',
    icono: 'text-button-icon-error-inverted',
  },
}

const tamanos: Record<Tamano, { conTexto: string; soloIcono: string; icono: number }> = {
  sm: { conTexto: 'h-button-height-sm gap-button-gap-sm px-button-padding-x-sm', soloIcono: 'size-button-height-sm', icono: 16 },
  md: { conTexto: 'h-button-height-md gap-button-gap-md px-button-padding-x-md', soloIcono: 'size-button-height-md', icono: 18 },
  lg: { conTexto: 'h-button-height-lg gap-button-gap-lg px-button-padding-x-lg', soloIcono: 'size-button-height-lg', icono: 20 },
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
      className={[
        variantes[variant].icono,
        'group-disabled:text-button-icon-neutral-disabled',
        loading ? 'animate-spin' : '',
      ].join(' ')}
    />
  )

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      title={iconOnly ? resto['aria-label'] : undefined}
      className={[
        'group inline-flex shrink-0 items-center justify-center rounded-button-radius text-button transition-colors',
        'focus-visible:outline-solid focus-visible:outline-width-button-border-width-focus focus-visible:outline-offset-2 focus-visible:outline-button-border-focus',
        'disabled:cursor-not-allowed disabled:text-button-text-neutral-disabled',
        variantes[variant].boton,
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
