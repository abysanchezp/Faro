import { useState, type FormEvent } from 'react'
import { Button, Heading, Input, Text, Toast } from '@/components'

// Pantalla para editar el perfil: el nombre y el correo.
// El error de cada campo aparece al salir de él o al enviar. Después, mientras la persona
// escribe, el error solo puede quitarse, nunca aparecer (guidelines de contracts/input.json).

export const title = 'Perfil'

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

export default function ProfileScreen() {
  const [name, setName] = useState('Ana García')
  const [email, setEmail] = useState('ana@correo.com')
  const [nameMessage, setNameMessage] = useState<string>()
  const [emailMessage, setEmailMessage] = useState<string>()
  const [saved, setSaved] = useState(false)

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
      <div className="flex flex-col gap-space-xs">
        <Heading level={1}>Tu perfil</Heading>
        <Text variant="secondary">Cambia tu nombre o tu correo cuando lo necesites.</Text>
      </div>

      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-space-lg">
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
          hint="Te enviaremos aquí los avisos de tus entrenamientos."
          value={email}
          onChange={(event) => {
            const value = event.target.value
            setEmail(value)
            setSaved(false)
            if (emailMessage && !emailError(value)) setEmailMessage(undefined)
          }}
          onBlur={() => setEmailMessage(emailError(email))}
          invalid={Boolean(emailMessage)}
          errorMessage={emailMessage}
        />
        <div className="flex justify-end">
          <Button type="submit">Guardar cambios</Button>
        </div>
      </form>

      {saved && (
        <Toast color="success" heading="Perfil guardado" onClose={() => setSaved(false)}>
          Verás los cambios la próxima vez que entres.
        </Toast>
      )}
    </main>
  )
}
