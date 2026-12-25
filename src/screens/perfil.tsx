import { IconMail, IconUser } from '@tabler/icons-react'
import { useId, useState, type FormEvent } from 'react'
import { Button, Input, Toast } from '@/components'

// Pantalla para editar el perfil de faro-training: el nombre y el correo.
// Todavía no hay ningún servidor conectado: al guardar, solo se muestra un aviso.

export const titulo = 'Editar perfil'

/** Comprobación sencilla del correo: algo, una @, algo, un punto y algo, sin espacios. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function isValidEmail(email: string) {
  return EMAIL_PATTERN.test(email.trim())
}

export interface ProfileScreenProps {
  /** Nombre con el que empieza el formulario. */
  defaultName?: string
  /** Correo con el que empieza el formulario. */
  defaultEmail?: string
}

export default function ProfileScreen({ defaultName = 'Marta', defaultEmail = 'marta@correo.com' }: ProfileScreenProps) {
  const [name, setName] = useState(defaultName)
  const [email, setEmail] = useState(defaultEmail)
  // El error del correo se enseña después de intentar guardar, no mientras se escribe por primera vez.
  const [submitted, setSubmitted] = useState(false)
  const [saved, setSaved] = useState(false)
  const emailId = useId()

  const emailInvalid = submitted && !isValidEmail(email)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    if (!isValidEmail(email)) {
      setSaved(false)
      // El foco va al campo con el error, para corregirlo enseguida.
      document.getElementById(emailId)?.focus()
      return
    }
    setSaved(true)
  }

  return (
    <main className="mx-auto flex w-full max-w-size-container-sm flex-col gap-space-xl p-space-lg">
      <h1 className="text-heading text-text-neutral">Editar perfil</h1>

      {/* noValidate: el error lo enseña Faro, con su mensaje, en lugar de la burbuja del navegador. */}
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-space-lg">
        <Input
          label="Nombre"
          name="name"
          autoComplete="name"
          iconStart={IconUser}
          value={name}
          onChange={(event) => {
            setName(event.target.value)
            setSaved(false)
          }}
        />
        <Input
          id={emailId}
          label="Correo electrónico"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          iconStart={IconMail}
          placeholder="nombre@correo.com"
          hint="Lo usamos para enviarte tu plan semanal."
          invalid={emailInvalid}
          errorMessage="Este correo no es válido. Escríbelo así: nombre@correo.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            setSaved(false)
          }}
        />
        <Button type="submit" size="lg" fullWidth>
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
