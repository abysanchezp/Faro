import { IconDeviceFloppy } from '@tabler/icons-react'
import { useState, type FormEvent } from 'react'
import { Button, Input, Toast } from '@/components'

// Pantalla para editar el perfil: el nombre y el correo de la usuaria.
// Hecha solo con componentes de Faro (Input, Button y Toast) y tokens.
// Los datos son de ejemplo: todavía no se guardan en ningún sitio.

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

export default function Profile({ defaultName = 'Lucía Martín', defaultEmail = 'lucia@correo.com' }: ProfileProps) {
  const [name, setName] = useState(defaultName)
  const [email, setEmail] = useState(defaultEmail)
  const [nameMessage, setNameMessage] = useState<string>()
  const [emailMessage, setEmailMessage] = useState<string>()
  const [isSaved, setIsSaved] = useState(false)

  // Como pide el contrato de Input: el error aparece al salir del campo o al enviar,
  // y mientras se escribe solo puede quitarse, nunca aparecer.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextNameMessage = nameError(name)
    const nextEmailMessage = emailError(email)
    setNameMessage(nextNameMessage)
    setEmailMessage(nextEmailMessage)
    setIsSaved(!nextNameMessage && !nextEmailMessage)
  }

  return (
    <main className="mx-auto flex max-w-size-container-sm flex-col gap-space-xl p-space-lg">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading text-text-neutral">Editar perfil</h1>
        <p className="text-body text-text-neutral-subtle">Cambia tu nombre o tu correo y guarda los cambios.</p>
      </header>

      {/* noValidate: los errores los enseña Input, con un texto claro, y no el navegador. */}
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-space-lg">
        <Input
          label="Nombre"
          name="name"
          autoComplete="name"
          value={name}
          invalid={Boolean(nameMessage)}
          errorMessage={nameMessage}
          onChange={(event) => {
            const value = event.target.value
            setName(value)
            setIsSaved(false)
            if (nameMessage && !nameError(value)) setNameMessage(undefined)
          }}
          onBlur={() => setNameMessage(nameError(name))}
        />
        <Input
          label="Correo"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="nombre@correo.com"
          hint="Te escribiremos aquí para avisarte de tus entrenamientos."
          value={email}
          invalid={Boolean(emailMessage)}
          errorMessage={emailMessage}
          onChange={(event) => {
            const value = event.target.value
            setEmail(value)
            setIsSaved(false)
            if (emailMessage && !emailError(value)) setEmailMessage(undefined)
          }}
          onBlur={() => setEmailMessage(emailError(email))}
        />
        <Button type="submit" iconStart={IconDeviceFloppy} className="self-start">
          Guardar cambios
        </Button>
      </form>

      {isSaved && (
        <Toast color="success" heading="Perfil guardado" onClose={() => setIsSaved(false)}>
          Tus datos están al día.
        </Toast>
      )}
    </main>
  )
}
