import { useId, type InputHTMLAttributes } from 'react'

// Interruptor para activar o desactivar una opción.
// El color activo es el token primary de Faro; el resto, provisionales de Tailwind.

type Tamano = 'sm' | 'md'

export interface SwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'role'> {
  /** Texto que explica qué activa el interruptor. */
  label: string
  /** Texto de ayuda bajo la etiqueta. */
  hint?: string
  /** Si es true, la etiqueta no se ve, pero la siguen leyendo los lectores de pantalla. */
  hideLabel?: boolean
  /** Tamaño del interruptor. Por defecto, 'md'. */
  size?: Tamano
}

const tamanos: Record<Tamano, { pista: string; bola: string; desplazamiento: string; texto: string }> = {
  sm: { pista: 'h-5 w-9', bola: 'size-4', desplazamiento: 'peer-checked:translate-x-4', texto: 'text-sm' },
  md: { pista: 'h-7 w-12', bola: 'size-6', desplazamiento: 'peer-checked:translate-x-5', texto: 'text-base' },
}

export function Switch({
  label,
  hint,
  hideLabel = false,
  size = 'md',
  id,
  disabled,
  className = '',
  ...resto
}: SwitchProps) {
  const idAutomatico = useId()
  const idCampo = id ?? idAutomatico
  const idAyuda = `${idCampo}-ayuda`
  const { pista, bola, desplazamiento, texto } = tamanos[size]

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {!hideLabel && (
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <label htmlFor={idCampo} className={`font-medium text-gray-900 ${texto}`}>
            {label}
          </label>
          {hint && (
            <p id={idAyuda} className="text-sm text-gray-600">
              {hint}
            </p>
          )}
        </div>
      )}

      <span className={`relative inline-flex shrink-0 ${pista}`}>
        <input
          id={idCampo}
          type="checkbox"
          role="switch"
          disabled={disabled}
          aria-label={hideLabel ? label : undefined}
          aria-describedby={hint && !hideLabel ? idAyuda : undefined}
          className="peer absolute inset-0 z-10 m-0 cursor-pointer appearance-none rounded-full outline-none disabled:cursor-not-allowed"
          {...resto}
        />
        {/* Pista: gris si está desactivado, color primary si está activado. */}
        <span
          aria-hidden="true"
          className={[
            'pointer-events-none absolute inset-0 rounded-full bg-gray-400 transition-colors',
            'peer-checked:bg-primary peer-hover:bg-gray-500 peer-checked:peer-hover:bg-primary-hover',
            'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-teal-600',
            'peer-disabled:opacity-50',
          ].join(' ')}
        />
        {/* Bola que se desliza a la derecha al activarse. */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-0.5 left-0.5 rounded-full bg-white shadow transition-transform ${bola} ${desplazamiento}`}
        />
      </span>
    </div>
  )
}
