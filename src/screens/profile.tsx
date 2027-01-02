import { IconDeviceFloppy, IconMail, IconUser } from '@tabler/icons-react'
import { useId, useState, type FormEvent } from 'react'
import { Button, Heading, Input, Text, Toast } from '@/components'

// Pantalla para editar el perfil: el nombre y el correo.
// Los datos son de ejemplo: todavía no se guardan en ningún sitio.

export const title = 'Perfil'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Comprueba el correo. Devuelve el mensaje de error, o undefined si es válido. */
function emailError(value: string) {
  if (!value.trim()) return 'Escribe tu correo.'
  return EMAIL_PATTERN.test(value.trim()) ? undefined : 'Escribe un correo con este formato: nombre@correo.com.'
}

export default function ProfileScreen() {
  const emailId = useId()
  const [name, setName] = useState('Carmen López')
  const [email, setEmail] = useState('carmen@correo.com')
  const [error, setError] = useState<string>()
  const [saved, setSaved] = useState(false)

  // El error se enseña al salir del campo o al guardar. Mientras se escribe,
  // solo se quita (cuando el correo ya es válido), nunca aparece (contrato de Input).
  function handleEmailChange(value: string) {
    setEmail(value)
    setSaved(false)
    if (error && !emailError(value)) setError(undefined)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const message = emailError(email)
    if (message) {
      setError(message)
      setSaved(false)
      // Lleva el foco al campo con el error, para que se corrija sin buscarlo.
      document.getElementById(emailId)?.focus()
      return
    }
    setSaved(true)
  }

  return (
    <main className="mx-auto flex w-full max-w-size-container-sm flex-col gap-space-xl p-space-lg">
      <div className="flex flex-col gap-space-xs">
        <Heading level={1}>Tu perfil</Heading>
        <Text variant="secondary">Revisa tus datos y guarda los cambios.</Text>
      </div>

      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-space-lg">
        <Input
          label="Nombre"
          iconStart={IconUser}
          autoComplete="name"
          value={name}
          onChange={(event) => {
            setName(event.target.value)
            setSaved(false)
          }}
        />
        <Input
          id={emailId}
          label="Correo"
          type="email"
          iconStart={IconMail}
          autoComplete="email"
          placeholder="nombre@correo.com"
          hint="Lo usamos para enviarte tu plan semanal."
          value={email}
          onChange={(event) => handleEmailChange(event.target.value)}
          onBlur={() => setError(emailError(email))}
          invalid={Boolean(error)}
          errorMessage={error}
        />
        <Button type="submit" iconStart={IconDeviceFloppy} className="self-start">
          Guardar cambios
        </Button>
      </form>

      {saved && (
        <Toast color="success" heading="Perfil guardado" onClose={() => setSaved(false)}>
          Tus datos se han actualizado.
        </Toast>
      )}
    </main>
  )
}
