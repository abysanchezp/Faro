import { IconAlertCircle, type TablerIcon } from '@tabler/icons-react'
import { useId, useRef, type InputHTMLAttributes } from 'react'

// Los colores, medidas, radios y textos salen de los tokens de componente de
// tokens/tokens.json (component.input). La tabla de clases está en docs/tokens.md.
// El campo va dentro de una caja (con el borde, el fondo y el anillo de foco) en la que el
// icono y el texto se colocan uno al lado del otro, separados por input.gap-icon. Así no hace
// falta calcular un relleno a mano para dejar sitio al icono.

type Tamano = 'sm' | 'md' | 'lg'

// Nombres de props según docs/prop-map.md.
// Nombre accesible (regla 3 de docs/accesibilidad.md): el nombre del campo es siempre su
// etiqueta visible (label). No acepta aria-label ni aria-labelledby, que la taparían y harían
// que el lector de pantalla dijera algo distinto de lo que se ve.
export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'aria-label' | 'aria-labelledby'> {
  /** Texto que aparece encima del campo. Obligatorio: es el nombre que lee el lector de pantalla. */
  label: string
  /** No se usa: el nombre del campo es su label. (Declarado para que TypeScript lo rechace.) */
  'aria-label'?: never
  /** No se usa: el nombre del campo es su label. (Declarado para que TypeScript lo rechace.) */
  'aria-labelledby'?: never
  /** Texto de ayuda que aparece debajo del campo. */
  hint?: string
  /** Si es true, el valor no es válido: el borde se pone rojo y el campo se marca con aria-invalid. */
  invalid?: boolean
  /**
   * Texto que explica el error y cómo arreglarlo. Solo se muestra si invalid es true;
   * entonces sustituye a la ayuda y se anuncia al lector de pantalla.
   */
  errorMessage?: string
  /** Icono de Tabler opcional dentro del campo, delante del texto. */
  iconStart?: TablerIcon
  /** Tamaño del campo. Por defecto, 'md'. */
  size?: Tamano
}

// El icono se coloca a la misma distancia del borde que el texto (padding-x).
const tamanos: Record<Tamano, { caja: string; icono: string }> = {
  sm: { caja: 'h-input-height-sm px-input-padding-x-sm', icono: 'size-input-icon-size-sm' },
  md: { caja: 'h-input-height-md px-input-padding-x-md', icono: 'size-input-icon-size-md' },
  lg: { caja: 'h-input-height-lg px-input-padding-x-lg', icono: 'size-input-icon-size-lg' },
}

export function Input({
  label,
  hint,
  invalid = false,
  errorMessage,
  iconStart: Icono,
  size = 'md',
  id,
  className = '',
  ...resto
}: InputProps) {
  const idAutomatico = useId()
  const idCampo = id ?? idAutomatico
  const idMensaje = `${idCampo}-mensaje`
  // El error solo se muestra si el campo está marcado como no válido.
  const error = invalid && errorMessage ? errorMessage : undefined
  const mensaje = error ?? hint
  const { caja, icono } = tamanos[size]
  const campoRef = useRef<HTMLInputElement>(null)

  // Una etiqueta vacía ('' o solo espacios) no la puede detectar TypeScript: se avisa al desarrollar.
  if (import.meta.env.DEV && !label.trim()) {
    console.error('Faro · Input: el campo no tiene nombre accesible. Escribe su label, que diga qué hay que escribir.')
  }
  if (import.meta.env.DEV && errorMessage && !invalid) {
    console.warn('Faro · Input: errorMessage no se muestra porque invalid no es true.')
  }

  return (
    <div className={`flex flex-col gap-input-gap ${className}`}>
      <label htmlFor={idCampo} className="text-input-label text-input-text-neutral">
        {label}
      </label>

      {/* Un clic en cualquier parte de la caja (también en el icono o en el relleno) pone el foco en el campo. */}
      <div
        onClick={() => campoRef.current?.focus()}
        className={[
          'flex w-full cursor-text items-center gap-input-gap-icon rounded-input-radius border-solid border-width-input-border-width bg-input-background-neutral transition-colors duration-input-transition ease-input-transition',
          // Anillo de foco doble en la caja (hueco blanco, anillo de color y anillo blanco por fuera),
          // cuando el campo que lleva dentro tiene el foco.
          'focus-within:focus-ring-input',
          'has-disabled:cursor-not-allowed has-disabled:bg-input-background-neutral-disabled',
          invalid
            ? 'border-input-border-error'
            : 'border-input-border-neutral has-enabled:hover:border-input-border-neutral-hover focus-within:border-input-border-focus',
          caja,
        ].join(' ')}
      >
        {Icono && (
          <Icono aria-hidden="true" className={`shrink-0 stroke-width-input-icon-stroke text-input-icon-neutral ${icono}`} />
        )}
        <input
          ref={campoRef}
          id={idCampo}
          aria-invalid={invalid || undefined}
          aria-describedby={mensaje ? idMensaje : undefined}
          className={[
            'h-full min-w-0 flex-1 bg-transparent text-input-value text-input-text-neutral placeholder:text-input-text-neutral-subtle',
            // El anillo de foco lo pinta la caja (focus-within), así que el campo no lleva el suyo.
            'outline-none',
            'disabled:cursor-not-allowed disabled:text-input-text-neutral-disabled',
          ].join(' ')}
          {...resto}
        />
      </div>

      {mensaje && (
        <p
          // Un error se anuncia al lector de pantalla en cuanto aparece (role="alert").
          // La key distinta hace que React cree un elemento nuevo al pasar de ayuda a error,
          // para que el aviso se lea también en ese caso (regla 4 de docs/accesibilidad.md).
          key={error ? 'error' : 'ayuda'}
          role={error ? 'alert' : undefined}
          id={idMensaje}
          className={`flex items-center gap-input-gap-message text-input-message ${error ? 'text-input-text-error' : 'text-input-text-neutral-subtle'}`}
        >
          {error && <IconAlertCircle aria-hidden="true" className="size-input-message-icon-size shrink-0 stroke-width-input-message-icon-stroke text-input-icon-error" />}
          {mensaje}
        </p>
      )}
    </div>
  )
}
