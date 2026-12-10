import { IconLoader2, type TablerIcon } from '@tabler/icons-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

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

// Nombre accesible (regla 3 de docs/accesibilidad.md): un botón con texto se llama como
// su texto; un botón de solo icono, como su aria-label. Nunca se queda sin nombre.
interface ConTexto {
  /** Si es true, el botón muestra solo el icono, sin texto. */
  iconOnly?: false
  /** Icono de Tabler opcional, por ejemplo IconPlus. */
  icon?: TablerIcon
  /** Texto del botón. Obligatorio: es lo que lee el lector de pantalla. */
  children: ReactNode
  /**
   * Un botón con texto no lleva aria-label: su nombre es el texto que se ve. Así el lector
   * de pantalla dice lo mismo que se lee, y quien da órdenes por voz puede decirlo.
   */
  'aria-label'?: never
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

// Los cambios con el ratón (hover) y al pulsar (active) solo se aplican si el botón está activo
// y no está bloqueado mientras carga (aria-disabled).
const variantes: Record<Variante, { boton: string; icono: string }> = {
  solid: {
    boton:
      'bg-button-background-brand text-button-text-brand-inverted enabled:not-aria-disabled:hover:bg-button-background-brand-hover enabled:not-aria-disabled:active:bg-button-background-brand-pressed disabled:bg-button-background-neutral-disabled aria-disabled:bg-button-background-neutral-disabled',
    icono: 'text-button-icon-brand-inverted',
  },
  soft: {
    boton:
      'bg-button-background-brand-subtle text-button-text-brand enabled:not-aria-disabled:hover:bg-button-background-brand-subtle-hover enabled:not-aria-disabled:active:bg-button-background-brand-subtle-pressed disabled:bg-button-background-neutral-disabled aria-disabled:bg-button-background-neutral-disabled',
    icono: 'text-button-icon-brand',
  },
  outline: {
    boton:
      'border-solid border-width-button-border-width border-button-border-brand text-button-text-brand enabled:not-aria-disabled:hover:bg-button-background-neutral-hover enabled:not-aria-disabled:active:bg-button-background-neutral-pressed disabled:border-button-border-neutral-disabled aria-disabled:border-button-border-neutral-disabled',
    icono: 'text-button-icon-brand',
  },
  ghost: {
    boton:
      'text-button-text-brand enabled:not-aria-disabled:hover:bg-button-background-neutral-hover enabled:not-aria-disabled:active:bg-button-background-neutral-pressed',
    icono: 'text-button-icon-brand',
  },
  danger: {
    boton:
      'bg-button-background-error text-button-text-error-inverted enabled:not-aria-disabled:hover:bg-button-background-error-hover enabled:not-aria-disabled:active:bg-button-background-error-pressed disabled:bg-button-background-neutral-disabled aria-disabled:bg-button-background-neutral-disabled',
    icono: 'text-button-icon-error-inverted',
  },
}

const tamanos: Record<Tamano, { conTexto: string; soloIcono: string; icono: string }> = {
  sm: { conTexto: 'h-button-height-sm gap-button-gap-sm px-button-padding-x-sm', soloIcono: 'size-button-height-sm', icono: 'size-button-icon-size-sm' },
  md: { conTexto: 'h-button-height-md gap-button-gap-md px-button-padding-x-md', soloIcono: 'size-button-height-md', icono: 'size-button-icon-size-md' },
  lg: { conTexto: 'h-button-height-lg gap-button-gap-lg px-button-padding-x-lg', soloIcono: 'size-button-height-lg', icono: 'size-button-icon-size-lg' },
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
  onClick,
  ...resto
}: ButtonProps) {
  const { conTexto, soloIcono, icono } = tamanos[size]

  // Un nombre vacío ('' o solo espacios) no lo puede detectar TypeScript: se avisa al desarrollar.
  if (import.meta.env.DEV) {
    const nombre = iconOnly ? resto['aria-label'] : children
    if (typeof nombre === 'string' && !nombre.trim()) {
      console.error(
        `Faro · Button: el botón no tiene nombre accesible. ${iconOnly ? 'Escribe un aria-label' : 'Escribe su texto'} que diga qué hace.`,
      )
    }
  }
  const IconoVisible = loading ? IconLoader2 : Icono

  const icon = IconoVisible && (
    <IconoVisible
      stroke={2}
      aria-hidden="true"
      className={[
        'shrink-0',
        icono,
        variantes[variant].icono,
        'group-disabled:text-button-icon-neutral-disabled group-aria-disabled:text-button-icon-neutral-disabled',
        loading ? 'animate-spin' : '',
      ].join(' ')}
    />
  )

  return (
    <button
      type={type}
      // Mientras carga, el botón se bloquea con aria-disabled y no con disabled:
      // así no pierde el foco del teclado (un botón desactivado lo pierde) y no se activa.
      disabled={disabled}
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      onClick={(evento) => {
        if (loading) {
          evento.preventDefault()
          return
        }
        onClick?.(evento)
      }}
      title={iconOnly ? resto['aria-label'] : undefined}
      className={[
        'group inline-flex shrink-0 items-center justify-center rounded-button-radius text-button transition-colors',
        // Anillo de foco doble (hueco blanco, anillo de color y anillo blanco por fuera), solo al usar el teclado.
        'focus-visible:focus-ring-button',
        'disabled:cursor-not-allowed disabled:text-button-text-neutral-disabled',
        'aria-disabled:cursor-not-allowed aria-disabled:text-button-text-neutral-disabled',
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
