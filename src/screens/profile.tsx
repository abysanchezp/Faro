import { useState, type FormEvent } from 'react'
import { Button, Heading, Input, Text, Toast } from '@/components'

// Pantalla para editar el perfil: el nombre y el correo.
// Solo usa componentes de Faro; las clases de className son de colocación y salen de los tokens.

export const title = 'Perfil'

/** Comprueba el formato del correo. Devuelve el mensaje de error, o undefined si es válido. */
function emailError(value: string) {
  if (!value.trim()) return 'Escribe tu correo.'
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? undefined : 'Escribe un correo con este formato: nombre@correo.com.'
}

export default function ProfileScreen() {
  const [name, setName] = useState('Ana')
  const [email, setEmail] = useState('ana@correo.com')
  const [error, setError] = useState<string>()
  const [saved, setSaved] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextError = emailError(email)
    setError(nextError)
    setSaved(!nextError)
  }

  return (
    <main className="mx-auto flex w-full max-w-size-container-sm flex-col gap-space-xl p-space-lg">
      <div className="flex flex-col gap-space-xs">
        <Heading level={1} size="lg">
          Editar perfil
        </Heading>
        <Text variant="secondary">Cambia tu nombre o tu correo y guarda los cambios.</Text>
      </div>

      <form noValidate className="flex flex-col gap-space-lg" onSubmit={handleSubmit}>
        <Input
          label="Nombre"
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
          autoComplete="email"
          placeholder="nombre@correo.com"
          value={email}
          onChange={(event) => {
            const value = event.target.value
            setEmail(value)
            setSaved(false)
            // Mientras se escribe, el error solo se quita: nunca aparece uno nuevo (contrato de Input).
            if (error && !emailError(value)) setError(undefined)
          }}
          // Al salir del campo se comprueba, si ya hay algo escrito.
          onBlur={() => {
            if (email) setError(emailError(email))
          }}
          invalid={Boolean(error)}
          errorMessage={error}
        />
        <Button type="submit" className="self-start">
          Guardar cambios
        </Button>
      </form>

      {saved && (
        <Toast color="success" heading="Cambios guardados" onClose={() => setSaved(false)}>
          Tu perfil está al día.
        </Toast>
      )}
    </main>
  )
}
