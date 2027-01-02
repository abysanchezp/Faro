import { useRef, useState } from 'react'
import { Button, Heading, Input, Text, Toast } from '@/components'

// Pantalla para editar el perfil: el nombre y el correo.
// Cómo se valida el correo (guidelines de contracts/input.json): el error aparece al salir del
// campo o al enviar. Después, mientras la persona escribe, el error solo puede quitarse (cuando
// ya lo ha corregido), nunca aparecer.

export const title = 'Perfil'

/** Comprueba el correo. Devuelve el mensaje de error, o undefined si es válido. */
function emailError(value: string) {
  if (!value.trim()) return 'Escribe tu correo.'
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? undefined : 'Escribe un correo con este formato: nombre@correo.com.'
}

export default function ProfileScreen() {
  const [name, setName] = useState('Ana García')
  const [email, setEmail] = useState('ana@correo.com')
  const [error, setError] = useState<string>()
  const [saved, setSaved] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  return (
    <main className="mx-auto flex w-full max-w-size-container-sm flex-col gap-space-xl px-space-lg py-space-2xl">
      <div className="flex flex-col gap-space-xs">
        <Heading level={1}>Tu perfil</Heading>
        <Text variant="secondary">Cambia tu nombre o tu correo y guarda los cambios.</Text>
      </div>

      <form
        ref={formRef}
        noValidate
        className="flex flex-col gap-space-lg"
        onSubmit={(event) => {
          event.preventDefault()
          const newError = emailError(email)
          setError(newError)
          setSaved(!newError)
        }}
      >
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
            // Al escribir, el error solo se quita: nunca aparece uno nuevo.
            if (error && !emailError(value)) setError(undefined)
          }}
          // Al salir del campo se comprueba, si ya hay algo escrito.
          onBlur={() => {
            if (email) setError(emailError(email))
          }}
          invalid={Boolean(error)}
          errorMessage={error}
        />
        <div className="flex justify-end">
          <Button type="submit" name="save">
            Guardar
          </Button>
        </div>
      </form>

      {saved && (
        <Toast color="success" heading="Perfil guardado" onClose={() => {
            setSaved(false)
            // El botón de cerrar desaparece: el foco vuelve a Guardar para no perderse (regla 2).
            const saveButton = formRef.current?.elements.namedItem('save')
            if (saveButton instanceof HTMLButtonElement) saveButton.focus()
          }}>
          Verás los cambios la próxima vez que entres.
        </Toast>
      )}
    </main>
  )
}
