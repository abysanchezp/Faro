import { IconAlertCircle, type TablerIcon } from '@tabler/icons-react'
import { useId, type InputHTMLAttributes } from 'react'

// Los colores, medidas, radios y textos salen de los tokens de componente de
// tokens/tokens.json (component.input). La tabla de clases está en docs/tokens.md.
// Excepción: el relleno izquierdo cuando hay icono (pl-8, pl-10 y pl-11) y la
// separación entre el icono de error y su mensaje (gap-1) todavía no tienen token.

type Tamano = 'sm' | 'md' | 'lg'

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
  /** Mensaje de error. Si existe, el campo se marca en rojo y sustituye a la ayuda. */
  error?: string
  /** Icono de Tabler opcional dentro del campo, a la izquierda. */
  icon?: TablerIcon
  /** Tamaño del campo. Por defecto, 'md'. */
  size?: Tamano
}

// El icono se coloca a la misma distancia del borde que el texto (padding-x).
const tamanos: Record<Tamano, { campo: string; conIcono: string; posicionIcono: string; icono: number }> = {
  sm: { campo: 'h-input-height-sm px-input-padding-x-sm', conIcono: 'pl-8', posicionIcono: 'left-input-padding-x-sm', icono: 16 },
  md: { campo: 'h-input-height-md px-input-padding-x-md', conIcono: 'pl-10', posicionIcono: 'left-input-padding-x-md', icono: 18 },
  lg: { campo: 'h-input-height-lg px-input-padding-x-lg', conIcono: 'pl-11', posicionIcono: 'left-input-padding-x-lg', icono: 20 },
}

export function Input({
  label,
  hint,
  error,
  icon: Icono,
  size = 'md',
  id,
  className = '',
  ...resto
}: InputProps) {
  const idAutomatico = useId()
  const idCampo = id ?? idAutomatico
  const idMensaje = `${idCampo}-mensaje`
  const mensaje = error ?? hint
  const { campo, conIcono, posicionIcono, icono } = tamanos[size]

  // Una etiqueta vacía ('' o solo espacios) no la puede detectar TypeScript: se avisa al desarrollar.
  if (import.meta.env.DEV && !label.trim()) {
    console.error('Faro · Input: el campo no tiene nombre accesible. Escribe su label, que diga qué hay que escribir.')
  }

  return (
    <div className={`flex flex-col gap-input-gap ${className}`}>
      <label htmlFor={idCampo} className="text-input-label text-input-text-neutral">
        {label}
      </label>

      <div className="relative">
        {Icono && (
          <Icono
            size={icono}
            stroke={1.75}
            aria-hidden="true"
            className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-input-icon-neutral ${posicionIcono}`}
          />
        )}
        <input
          id={idCampo}
          aria-invalid={error ? true : undefined}
          aria-describedby={mensaje ? idMensaje : undefined}
          className={[
            'w-full rounded-input-radius border-solid border-width-input-border-width bg-input-background-neutral text-input-value text-input-text-neutral placeholder:text-input-text-neutral-subtle transition-colors',
            // Anillo de foco doble (hueco blanco, anillo de color y anillo blanco por fuera).
            'focus:focus-ring-input',
            'disabled:cursor-not-allowed disabled:bg-input-background-neutral-disabled disabled:text-input-text-neutral-disabled',
            error
              ? 'border-input-border-error'
              : 'border-input-border-neutral enabled:hover:border-input-border-neutral-hover focus:border-input-border-focus',
            campo,
            Icono ? conIcono : '',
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
          className={`flex items-center gap-1 text-input-message ${error ? 'text-input-text-error' : 'text-input-text-neutral-subtle'}`}
        >
          {error && <IconAlertCircle size={16} stroke={2} aria-hidden="true" className="shrink-0 text-input-icon-error" />}
          {mensaje}
        </p>
      )}
    </div>
  )
}
