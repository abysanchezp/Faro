import type { InputHTMLAttributes } from 'react'

// Los colores, medidas, radios y textos salen de los tokens de componente de
// tokens/tokens.json (component.switch). La tabla de clases está en docs/tokens.md.
// Partes (contracts/switch.json): root (label) → track (span) → control (input) + thumb (span) → label (span).
// El control es una casilla de HTML con role="switch", invisible y del tamaño del carril:
// el navegador le da el foco, el cambio con Espacio y el envío en un formulario.
// El carril se pinta según el estado de la casilla que lleva dentro (has-checked, has-focus-visible),
// así que funciona igual si lo controla la pantalla (checked) o no (defaultChecked).

// Nombres de props según docs/prop-map.md.
// Nombre accesible (regla 3 de docs/accesibilidad.md): es siempre su texto visible (label),
// porque la casilla va dentro de la <label>. No acepta aria-label ni aria-labelledby, que lo taparían.
export interface SwitchProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'type' | 'role' | 'size' | 'children' | 'aria-label' | 'aria-labelledby'
  > {
  /** Texto visible al lado del interruptor. Obligatorio: es el nombre que lee el lector de pantalla. */
  label: string
  /** No se usa: el nombre del interruptor es su label. (Declarado para que TypeScript lo rechace.) */
  'aria-label'?: never
  /** No se usa: el nombre del interruptor es su label. (Declarado para que TypeScript lo rechace.) */
  'aria-labelledby'?: never
}

export function Switch({ label, disabled = false, className = '', ...rest }: SwitchProps) {
  // Un texto vacío ('' o solo espacios) no lo puede detectar TypeScript: se avisa al desarrollar.
  if (import.meta.env.DEV && !label.trim()) {
    console.error('Faro · Switch: el interruptor no tiene nombre accesible. Escribe su label, que diga qué se activa.')
  }

  const track = disabled
    ? 'bg-switch-background-neutral-disabled border-switch-border-neutral-disabled'
    : [
        'bg-switch-background-neutral border-switch-border-neutral',
        'group-hover/switch:border-switch-border-neutral-hover',
        'has-checked:bg-switch-background-brand has-checked:border-switch-border-brand',
        'group-hover/switch:has-checked:bg-switch-background-brand-hover group-hover/switch:has-checked:border-switch-border-brand',
      ].join(' ')
  const thumb = disabled
    ? 'text-switch-icon-neutral-disabled'
    : 'text-switch-icon-neutral group-has-checked/track:text-switch-icon-brand-inverted'

  return (
    <label
      className={`group/switch inline-flex items-center gap-switch-gap ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} ${className}`}
    >
      <span
        className={[
          'group/track relative inline-flex h-switch-height w-switch-width shrink-0 items-center justify-start rounded-switch-radius border-solid border-width-switch-border-width p-switch-padding transition-colors duration-switch-transition ease-switch-transition',
          // Activado, el círculo pasa a la derecha: el estado no depende solo del color.
          'has-checked:justify-end',
          // Anillo de foco doble en el carril, solo al llegar con el teclado.
          'has-focus-visible:focus-ring-switch',
          track,
        ].join(' ')}
      >
        <input
          type="checkbox"
          role="switch"
          disabled={disabled}
          // El anillo de foco lo pinta el carril, así que la casilla (invisible) no lleva el suyo.
          className="absolute inset-0 m-0 cursor-pointer opacity-0 outline-none disabled:cursor-not-allowed"
          {...rest}
        />
        <span
          aria-hidden="true"
          className={`size-switch-icon-size rounded-switch-radius bg-current transition-colors duration-switch-transition ease-switch-transition ${thumb}`}
        />
      </span>
      <span className={`text-switch-label ${disabled ? 'text-switch-text-neutral-disabled' : 'text-switch-text-neutral'}`}>
        {label}
      </span>
    </label>
  )
}
