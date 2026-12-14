import { IconX } from '@tabler/icons-react'
import { useEffect, useId, useRef, type DialogHTMLAttributes, type ReactNode } from 'react'
import { Button } from '@/components'

// Los colores, medidas, radios, textos y la sombra salen de los tokens de componente de
// tokens/tokens.json (component.dialog). La tabla de clases está en docs/tokens.md.
//
// Usa el elemento <dialog> nativo, abierto con showModal(). El navegador se encarga de:
// - poner el foco dentro al abrirlo y devolverlo a donde estaba al cerrarlo;
// - no dejar que el foco ni el lector de pantalla salgan a lo que hay detrás;
// - cerrarlo con Esc;
// - pintar la capa oscura de detrás (::backdrop).

// Nombres de props según docs/prop-map.md.
export interface DialogProps
  extends Omit<DialogHTMLAttributes<HTMLDialogElement>, 'open' | 'onClose' | 'title' | 'aria-label' | 'aria-labelledby'> {
  /** Si es true, el diálogo está abierto. Lo controla la pantalla que lo usa. */
  open: boolean
  /**
   * Se llama cada vez que el diálogo se cierra: con Esc, con el botón de cerrar o con un
   * formulario method="dialog". La pantalla tiene que poner open a false.
   */
  onClose: () => void
  /** Título del diálogo. Obligatorio: es su nombre accesible. Se pinta como un h2. */
  heading: ReactNode
  /**
   * No se usa: el título del diálogo va en heading. (Declarado para que TypeScript lo rechace:
   * en HTML, title es el texto que aparece al dejar el ratón encima.)
   */
  title?: never
  /** No se usa: el nombre del diálogo es su heading. (Declarado para que TypeScript lo rechace.) */
  'aria-label'?: never
  /** No se usa: el nombre del diálogo es su heading. (Declarado para que TypeScript lo rechace.) */
  'aria-labelledby'?: never
  /** Texto corto bajo el título. El lector de pantalla lo lee al abrir el diálogo. */
  description?: ReactNode
  /** Contenido del pie, por ejemplo los botones Cancelar y Guardar. */
  footer?: ReactNode
}

export function Dialog({
  open,
  onClose,
  heading,
  description,
  footer,
  className = '',
  children,
  ...rest
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const headingId = useId()
  const descriptionId = useId()

  // Abre o cierra el <dialog> cuando cambia open. showModal() lo abre como modal:
  // lo de detrás queda bloqueado y Esc lo cierra.
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby={headingId}
      aria-describedby={description ? descriptionId : undefined}
      // El evento close llega siempre que se cierra (Esc, botón de cerrar o formulario): un solo camino.
      onClose={onClose}
      className={[
        // m-auto lo centra (Tailwind quita el margen que pone el navegador). El ancho máximo del
        // navegador se mantiene, así que en pantallas estrechas deja margen a los lados.
        'm-auto w-dialog-width rounded-dialog-radius border-none bg-dialog-background-neutral p-dialog-padding text-dialog-text-neutral shadow-dialog-elevation',
        'backdrop:bg-dialog-background-overlay',
        className,
      ].join(' ')}
      {...rest}
    >
      {/* El diseño va en un div: si el <dialog> tuviera display flex, se vería también cerrado. */}
      <div className="flex flex-col gap-dialog-gap-content">
        <header className="flex items-start justify-between gap-dialog-gap-header">
          <div className="flex flex-col gap-dialog-gap-title">
            <h2 id={headingId} className="text-dialog-title">
              {heading}
            </h2>
            {description && (
              <p id={descriptionId} className="text-dialog-description text-dialog-text-neutral-subtle">
                {description}
              </p>
            )}
          </div>
          <Button variant="ghost" size="sm" iconOnly icon={IconX} aria-label="Cerrar" onClick={() => ref.current?.close()} />
        </header>

        {children && <div>{children}</div>}

        {footer && <footer className="flex flex-wrap items-center justify-end gap-dialog-gap-footer">{footer}</footer>}
      </div>
    </dialog>
  )
}
