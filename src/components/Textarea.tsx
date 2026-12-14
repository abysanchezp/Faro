import { IconAlertCircle } from '@tabler/icons-react'
import { useId, type TextareaHTMLAttributes } from 'react'

// Los colores, medidas, radios y textos salen de los tokens de componente de
// tokens/tokens.json (component.textarea). La tabla de clases está en docs/tokens.md.
// Funciona igual que Input (etiqueta, ayuda y error), pero para textos de varias líneas.

// Nombres de props según docs/prop-map.md.
// Nombre accesible (regla 3 de docs/accesibilidad.md): el nombre del área de texto es siempre
// su etiqueta visible (label). No acepta aria-label ni aria-labelledby, que la taparían.
export interface TextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'aria-label' | 'aria-labelledby'> {
  /** Texto que aparece encima del área de texto. Obligatorio: es el nombre que lee el lector de pantalla. */
  label: string
  /** No se usa: el nombre del área de texto es su label. (Declarado para que TypeScript lo rechace.) */
  'aria-label'?: never
  /** No se usa: el nombre del área de texto es su label. (Declarado para que TypeScript lo rechace.) */
  'aria-labelledby'?: never
  /** Texto de ayuda que aparece debajo. */
  hint?: string
  /** Si es true, el valor no es válido: el borde se pone rojo y se marca con aria-invalid. */
  invalid?: boolean
  /**
   * Texto que explica el error y cómo arreglarlo. Solo se muestra si invalid es true;
   * entonces sustituye a la ayuda y se anuncia al lector de pantalla.
   */
  errorMessage?: string
  /** Número de líneas que se ven sin desplazarse. Por defecto, 4. Atributo de HTML. */
  rows?: number
}

export function Textarea({
  label,
  hint,
  invalid = false,
  errorMessage,
  rows = 4,
  id,
  className = '',
  ...rest
}: TextareaProps) {
  const autoId = useId()
  const fieldId = id ?? autoId
  const messageId = `${fieldId}-message`
  // El error solo se muestra si el área de texto está marcada como no válida.
  const error = invalid && errorMessage ? errorMessage : undefined
  const message = error ?? hint

  // Una etiqueta vacía ('' o solo espacios) no la puede detectar TypeScript: se avisa al desarrollar.
  if (import.meta.env.DEV && !label.trim()) {
    console.error('Faro · Textarea: el área de texto no tiene nombre accesible. Escribe su label, que diga qué hay que escribir.')
  }
  if (import.meta.env.DEV && errorMessage && !invalid) {
    console.warn('Faro · Textarea: errorMessage no se muestra porque invalid no es true.')
  }

  return (
    <div className={`flex flex-col gap-textarea-gap ${className}`}>
      <label htmlFor={fieldId} className="text-textarea-label text-textarea-text-neutral">
        {label}
      </label>

      <textarea
        id={fieldId}
        rows={rows}
        aria-invalid={invalid || undefined}
        aria-describedby={message ? messageId : undefined}
        className={[
          'block w-full resize-y rounded-textarea-radius border-solid border-width-textarea-border-width bg-textarea-background-neutral px-textarea-padding-x py-textarea-padding-y',
          'text-textarea-value text-textarea-text-neutral placeholder:text-textarea-text-neutral-subtle',
          'transition-colors duration-textarea-transition ease-textarea-transition',
          // Anillo de foco doble (hueco blanco, anillo de color y anillo blanco por fuera) mientras se escribe.
          'focus:focus-ring-textarea',
          'disabled:cursor-not-allowed disabled:resize-none disabled:bg-textarea-background-neutral-disabled disabled:text-textarea-text-neutral-disabled',
          invalid
            ? 'border-textarea-border-error'
            : 'border-textarea-border-neutral enabled:hover:border-textarea-border-neutral-hover focus:border-textarea-border-focus',
        ].join(' ')}
        {...rest}
      />

      {message && (
        <p
          // Un error se anuncia al lector de pantalla en cuanto aparece (role="alert").
          // La key distinta hace que React cree un elemento nuevo al pasar de ayuda a error,
          // para que el aviso se lea también en ese caso (regla 4 de docs/accesibilidad.md).
          key={error ? 'error' : 'hint'}
          role={error ? 'alert' : undefined}
          id={messageId}
          className={`flex items-center gap-textarea-gap-message text-textarea-message ${error ? 'text-textarea-text-error' : 'text-textarea-text-neutral-subtle'}`}
        >
          {error && (
            <IconAlertCircle
              aria-hidden="true"
              className="size-textarea-message-icon-size shrink-0 stroke-width-textarea-message-icon-stroke text-textarea-icon-error"
            />
          )}
          {message}
        </p>
      )}
    </div>
  )
}
