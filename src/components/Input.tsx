import { IconAlertCircle, type TablerIcon } from '@tabler/icons-react'
import { useId, type InputHTMLAttributes } from 'react'

// Colores provisionales de la paleta de Tailwind: todavía no son tokens de Faro.

type Tamano = 'sm' | 'md' | 'lg'

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Texto que aparece encima del campo. */
  label: string
  /** Texto de ayuda que aparece debajo del campo. */
  hint?: string
  /** Mensaje de error. Si existe, el campo se marca en rojo y sustituye a la ayuda. */
  error?: string
  /** Icono de Tabler opcional dentro del campo, a la izquierda. */
  icon?: TablerIcon
  /** Tamaño del campo. Por defecto, 'md'. */
  size?: Tamano
}

const tamanos: Record<Tamano, { campo: string; conIcono: string; icono: number }> = {
  sm: { campo: 'h-8 px-2.5 text-sm', conIcono: 'pl-8', icono: 16 },
  md: { campo: 'h-10 px-3 text-base', conIcono: 'pl-10', icono: 18 },
  lg: { campo: 'h-12 px-4 text-lg', conIcono: 'pl-11', icono: 20 },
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
  const { campo, conIcono, icono } = tamanos[size]

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={idCampo} className="text-sm font-medium text-gray-900">
        {label}
      </label>

      <div className="relative">
        {Icono && (
          <Icono
            size={icono}
            stroke={1.75}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-gray-500"
          />
        )}
        <input
          id={idCampo}
          aria-invalid={error ? true : undefined}
          aria-describedby={mensaje ? idMensaje : undefined}
          className={[
            'w-full rounded-lg border bg-white text-gray-900 placeholder:text-gray-400 transition-colors',
            'focus:outline-2 focus:outline-offset-0',
            'disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500',
            error
              ? 'border-red-600 focus:outline-red-600'
              : 'border-gray-300 hover:border-gray-400 focus:border-teal-600 focus:outline-teal-600',
            campo,
            Icono ? conIcono : '',
          ].join(' ')}
          {...resto}
        />
      </div>

      {mensaje && (
        <p
          id={idMensaje}
          className={`flex items-center gap-1 text-sm ${error ? 'text-red-700' : 'text-gray-600'}`}
        >
          {error && <IconAlertCircle size={16} stroke={2} aria-hidden="true" className="shrink-0" />}
          {mensaje}
        </p>
      )}
    </div>
  )
}
