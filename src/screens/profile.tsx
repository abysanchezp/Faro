import { IconDeviceFloppy } from '@tabler/icons-react'
import { useState, type FormEvent } from 'react'
import { Button, Input, Toast } from '@/components'

// Pantalla para editar el perfil de faro-training: el nombre y el correo.
// Los datos son de ejemplo: todavía no se guardan en ningún sitio.
//
// Cómo se valida (guidelines de contracts/input.json): el error aparece al salir del campo
// o al enviar. Después, mientras la persona escribe, el error solo puede quitarse (cuando ya
// lo ha corregido), nunca aparecer.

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

// Identificadores de los campos, para llevar el foco al primero con un error al enviar.
const NAME_ID = 'profile-name'
const EMAIL_ID = 'profile-email'

interface ProfileProps {
  /** Nombre con el que empieza el formulario. */
  defaultName?: string
  /** Correo con el que empieza el formulario. */
  defaultEmail?: string
}

function Profile({ defaultName = 'Lucía', defaultEmail = 'lucia@correo.com' }: ProfileProps) {
  const [name, setName] = useState(defaultName)
  const [email, setEmail] = useState(defaultEmail)
  const [nameMessage, setNameMessage] = useState<string>()
  const [emailMessage, setEmailMessage] = useState<string>()
  const [saved, setSaved] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextNameMessage = nameError(name)
    const nextEmailMessage = emailError(email)
    setNameMessage(nextNameMessage)
    setEmailMessage(nextEmailMessage)

    // Si hay algún error, el foco va al primer campo que lo tiene, para corregirlo.
    if (nextNameMessage) {
      setSaved(false)
      document.getElementById(NAME_ID)?.focus()
      return
    }
    if (nextEmailMessage) {
      setSaved(false)
      document.getElementById(EMAIL_ID)?.focus()
      return
    }
    setSaved(true)
  }

  return (
    <main className="mx-auto flex max-w-size-container-sm flex-col gap-space-xl p-space-lg">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading text-text-neutral">Editar perfil</h1>
        <p className="text-body text-text-neutral-subtle">Cambia tu nombre y el correo con el que entras en faro-training.</p>
      </header>

      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-space-lg">
        <Input
          id={NAME_ID}
          label="Nombre"
          autoComplete="name"
          value={name}
          onChange={(event) => {
            const value = event.target.value
            setName(value)
            setSaved(false)
            // Al escribir, el error solo se quita: nunca aparece uno nuevo.
            if (nameMessage && !nameError(value)) setNameMessage(undefined)
          }}
          onBlur={() => setNameMessage(nameError(name))}
          invalid={Boolean(nameMessage)}
          errorMessage={nameMessage}
        />
        <Input
          id={EMAIL_ID}
          label="Correo"
          type="email"
          autoComplete="email"
          placeholder="nombre@correo.com"
          hint="Lo usas para entrar en la app."
          value={email}
          onChange={(event) => {
            const value = event.target.value
            setEmail(value)
            setSaved(false)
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
        <Toast color="success" heading="Perfil guardado" onClose={() => setSaved(false)}>
          Tus cambios se han guardado.
        </Toast>
      )}
    </main>
  )
}

export default Profile
