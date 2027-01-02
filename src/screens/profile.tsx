import { useState, type FormEvent } from 'react'
import { Button, Heading, Input, Text, Toast } from '@/components'

// Pantalla para editar el perfil: el nombre y el correo.
// Los datos son de ejemplo: todavía no se guardan en ningún servidor.

export const title = 'Perfil'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function isValidEmail(email: string) {
  return emailPattern.test(email.trim())
}

/** Dice qué falla en el correo y cómo arreglarlo (content de contracts/input.json). */
function emailErrorMessage(email: string) {
  if (!email.trim()) return 'Escribe tu correo.'
  return 'Escribe un correo con este formato: nombre@correo.com.'
}

function ProfileScreen() {
  const [name, setName] = useState('Carmen Ruiz')
  const [email, setEmail] = useState('carmen@correo.com')
  const [emailInvalid, setEmailInvalid] = useState(false)
  const [saved, setSaved] = useState(false)

  // El error aparece al salir del campo o al guardar. Mientras se escribe,
  // solo se quita (cuando ya es válido), nunca aparece (contrato de Input).
  const handleEmailChange = (value: string) => {
    setEmail(value)
    setSaved(false)
    if (emailInvalid && isValidEmail(value)) setEmailInvalid(false)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!isValidEmail(email)) {
      setEmailInvalid(true)
      setSaved(false)
      return
    }
    setSaved(true)
  }

  return (
    <main className="mx-auto flex w-full max-w-size-container-md flex-col gap-space-xl p-space-xl">
      <div className="flex flex-col gap-space-sm">
        <Heading level={1}>Editar perfil</Heading>
        <Text variant="secondary">Cambia tu nombre y tu correo cuando quieras.</Text>
      </div>

      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-space-lg">
        <Input
          label="Nombre"
          name="name"
          autoComplete="name"
          value={name}
          onChange={(event) => {
            setName(event.target.value)
            setSaved(false)
          }}
        />
        <Input
          label="Correo"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="nombre@correo.com"
          hint="Te escribiremos aquí para avisarte de tus entrenamientos."
          value={email}
          invalid={emailInvalid}
          errorMessage={emailErrorMessage(email)}
          onChange={(event) => handleEmailChange(event.target.value)}
          onBlur={() => setEmailInvalid(!isValidEmail(email))}
        />
        <Button type="submit" className="self-start">
          Guardar cambios
        </Button>
      </form>

      {saved && (
        <Toast color="success" heading="Perfil guardado" onClose={() => setSaved(false)}>
          Tus cambios ya están guardados.
        </Toast>
      )}
    </main>
  )
}

export default ProfileScreen
