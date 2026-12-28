import { IconMail, IconUser } from '@tabler/icons-react'
import { useId, useState, type FormEvent } from 'react'
import { Button, Input, Toast } from '@/components'

// Pantalla para editar el perfil: el nombre y el correo.
// Solo usa componentes de Faro y, para colocarlos, tokens de semantic (docs/tokens.md).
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

interface ProfileProps {
  /** Nombre con el que empieza el formulario. */
  defaultName?: string
  /** Correo con el que empieza el formulario. */
  defaultEmail?: string
}

export function Profile({ defaultName = 'Carmen López', defaultEmail = 'carmen@correo.com' }: ProfileProps) {
  const [name, setName] = useState(defaultName)
  const [email, setEmail] = useState(defaultEmail)
  const [nameMessage, setNameMessage] = useState<string>()
  const [emailMessage, setEmailMessage] = useState<string>()
  const [saved, setSaved] = useState(false)
  const saveId = useId()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextNameMessage = nameError(name)
    const nextEmailMessage = emailError(email)
    setNameMessage(nextNameMessage)
    setEmailMessage(nextEmailMessage)
    setSaved(!nextNameMessage && !nextEmailMessage)
  }

  return (
    <main className="mx-auto flex max-w-size-container-sm flex-col gap-space-xl p-space-lg">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading text-text-neutral">Editar perfil</h1>
        <p className="text-body text-text-neutral-subtle">Cambia tu nombre y tu correo cuando lo necesites.</p>
      </header>

      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-space-lg">
        <Input
          label="Nombre"
          name="name"
          autoComplete="name"
          iconStart={IconUser}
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
          label="Correo"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="nombre@correo.com"
          hint="Lo usaremos para enviarte tus planes."
          iconStart={IconMail}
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

        <Button id={saveId} type="submit" className="self-start">
          Guardar cambios
        </Button>
      </form>

      {saved && (
        <Toast color="success" heading="Perfil guardado" onClose={() => {
            setSaved(false)
            // El foco vuelve al botón Guardar para no perder el sitio con el teclado.
            document.getElementById(saveId)?.focus()
          }}>
          Verás tus datos nuevos la próxima vez que entres.
        </Toast>
      )}
    </main>
  )
}

export default function ProfileScreen() {
  return <Profile />
}
