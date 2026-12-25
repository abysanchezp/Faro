import { useId, type InputHTMLAttributes } from 'react'

// El color de "activado" es el token primary de Faro (src/index.css).
// El resto son colores provisionales de la paleta de Tailwind.

type Tamano = 'sm' | 'md' | 'lg'

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Texto que aparece junto al interruptor y que leen los lectores de pantalla. */
  label: string
  /** Texto de ayuda que aparece debajo de la etiqueta. */
  hint?: string
  /** Tamaño del interruptor. Por defecto, 'md'. */
  size?: Tamano
}

const tamanos: Record<Tamano, { pista: string; bola: string; etiqueta: string }> = {
  sm: { pista: 'h-5 w-9', bola: 'size-4 peer-checked:translate-x-4', etiqueta: 'text-sm' },
  md: { pista: 'h-6 w-11', bola: 'size-5 peer-checked:translate-x-5', etiqueta: 'text-base' },
  lg: { pista: 'h-8 w-14', bola: 'size-7 peer-checked:translate-x-6', etiqueta: 'text-lg' },
}

/**
 * Interruptor para activar o desactivar una opción.
 * Por dentro es una casilla de HTML con role="switch", así que funciona con
 * teclado (barra espaciadora) y con lectores de pantalla.
 */
export function Switch({ label, hint, size = 'md', id, className = '', disabled, ...resto }: SwitchProps) {
  const idAutomatico = useId()
  const idCampo = id ?? idAutomatico
  const idAyuda = `${idCampo}-ayuda`
  const { pista, bola, etiqueta } = tamanos[size]

  return (
    <div className={`flex items-center justify-between gap-4 ${className}`}>
      <div className="flex flex-col gap-0.5">
        <label
          htmlFor={idCampo}
          className={`font-medium text-gray-900 ${etiqueta} ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
        >
          {label}
        </label>
        {hint && (
          <p id={idAyuda} className="text-sm text-gray-600">
            {hint}
          </p>
        )}
      </div>

      <span className={`relative inline-flex shrink-0 ${pista}`}>
        <input
          id={idCampo}
          type="checkbox"
          role="switch"
          disabled={disabled}
          aria-describedby={hint ? idAyuda : undefined}
          className={[
            'peer absolute inset-0 m-0 size-full cursor-pointer appearance-none rounded-full bg-gray-500 transition-colors',
            'checked:bg-primary hover:bg-gray-600 checked:hover:bg-primary-hover',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600',
            'disabled:cursor-not-allowed disabled:opacity-50',
          ].join(' ')}
          {...resto}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-0.5 left-0.5 rounded-full bg-white shadow-sm transition-transform ${bola}`}
        />
      </span>
    </div>
  )
}
