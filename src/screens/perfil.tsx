import { IconDeviceFloppy } from '@tabler/icons-react'
import { useRef, useState, type FormEvent } from 'react'
import { Button, Input, Toast } from '@/components'

// Pantalla para editar el perfil: el nombre y el correo. Solo usa componentes de Faro.
// Los datos son de ejemplo: todavía no se guardan en ningún sitio.
// La validación sigue las guidelines de contracts/input.json: el error aparece al salir del
// campo o al enviar, y mientras se escribe solo puede quitarse, nunca aparecer.

export const title = 'Editar perfil'

/** Comprueba el nombre. Devuelve el mensaje de error, o undefined si es válido. */
function nameError(value: string) {
  return value.trim() ? undefined : 'Escribe tu nombre.'
}

/** Comprueba el formato del correo. Devuelve el mensaje de error, o undefined si es válido. */
function emailError(value: string) {
  if (!value.trim()) return 'Escribe tu correo.'
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
    ? undefined
    : 'Escribe un correo con este formato: nombre@correo.com.'
}

interface EditProfileProps {
  /** Datos con los que empieza el formulario. */
  defaultName?: string
  defaultEmail?: string
}

export default function EditProfile({ defaultName = 'Ana García', defaultEmail = 'ana@correo.com' }: EditProfileProps) {
  const [name, setName] = useState(defaultName)
  const [email, setEmail] = useState(defaultEmail)
  const [nameMessage, setNameMessage] = useState<string>()
  const [emailMessage, setEmailMessage] = useState<string>()
  const [saved, setSaved] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  // Al cerrar el aviso con su botón, el foco vuelve al botón de guardar, para no perderse.
  const closeToast = () => {
    setSaved(false)
    const elements = Array.from(formRef.current?.elements ?? [])
    const saveButton = elements.find((element): element is HTMLButtonElement => element instanceof HTMLButtonElement && element.type === 'submit')
    saveButton?.focus()
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextName = nameError(name)
    const nextEmail = emailError(email)
    setNameMessage(nextName)
    setEmailMessage(nextEmail)
    setSaved(!nextName && !nextEmail)
  }

  return (
    <main className="mx-auto flex max-w-size-container-sm flex-col gap-space-xl p-space-lg">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading text-text-neutral">Editar perfil</h1>
        <p className="text-body text-text-neutral-subtle">Cambia tu nombre o tu correo y guarda los cambios.</p>
      </header>

      <form ref={formRef} noValidate onSubmit={handleSubmit} className="flex flex-col gap-space-lg">
        <Input
          label="Nombre"
          autoComplete="name"
          value={name}
          onChange={(event) => {
            const value = event.target.value
            setName(value)
            setSaved(false)
            if (nameMessage && !nameError(value)) setNameMessage(undefined)
          }}
          onBlur={() => setNameMessage(nameError(name))}
          invalid={Boolean(nameMessage)}
          errorMessage={nameMessage}
        />
        <Input
          label="Correo"
          type="email"
          autoComplete="email"
          placeholder="nombre@correo.com"
          hint="Lo usamos para enviarte tu plan semanal."
          value={email}
          onChange={(event) => {
            const value = event.target.value
            setEmail(value)
            setSaved(false)
            // Al escribir, el error solo se quita: nunca aparece uno nuevo.
            if (emailMessage && !emailError(value)) setEmailMessage(undefined)
          }}
          // Al salir del campo se comprueba, si ya hay algo escrito.
          onBlur={() => {
            if (email) setEmailMessage(emailError(email))
          }}
          invalid={Boolean(emailMessage)}
          errorMessage={emailMessage}
        />
        <Button type="submit" iconStart={IconDeviceFloppy} className="self-start">
          Guardar cambios
        </Button>
      </form>

      {saved && (
        <Toast color="success" heading="Perfil guardado" onClose={closeToast}>
          Tus cambios se han guardado.
        </Toast>
      )}
    </main>
  )
}
