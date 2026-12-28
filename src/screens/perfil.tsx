import { IconDeviceFloppy } from '@tabler/icons-react'
import { useState, type FormEvent } from 'react'
import { Button, Input, Toast } from '@/components'

// Pantalla para editar el perfil: el nombre y el correo de la persona.
// Está hecha solo con componentes de Faro (Input, Button y Toast). Los datos son de ejemplo:
// todavía no se guardan en ningún sitio.
//
// Cuándo aparece el error del correo (guía de Input, en contracts/input.json):
//   - al salir del campo o al pulsar Guardar, si el correo no es válido;
//   - después, mientras se escribe, el error solo se quita (cuando ya está bien), nunca aparece.

export const title = 'Editar perfil'

const EMAIL_FIELD_ID = 'profile-email'
const EMAIL_ERROR = 'Escribe un correo con @, como nombre@correo.com.'

/** true si el texto tiene forma de correo: algo, una @, algo, un punto y algo, sin espacios. */
function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

function Profile() {
  const [name, setName] = useState('Marta López')
  const [email, setEmail] = useState('marta@correo.com')
  const [emailInvalid, setEmailInvalid] = useState(false)
  const [saved, setSaved] = useState(false)

  function handleEmailChange(value: string) {
    setEmail(value)
    setSaved(false)
    // Mientras se escribe, el error solo se quita, nunca aparece.
    if (emailInvalid && isValidEmail(value)) setEmailInvalid(false)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!isValidEmail(email)) {
      setEmailInvalid(true)
      setSaved(false)
      // El foco va al campo con el error, para que se pueda corregir sin buscarlo.
      document.getElementById(EMAIL_FIELD_ID)?.focus()
      return
    }
    setSaved(true)
  }

  return (
    <main className="mx-auto flex max-w-size-container-sm flex-col gap-space-xl p-space-xl">
      <h1 className="text-heading">{title}</h1>

      {/* noValidate: el error lo enseña Input con su errorMessage, no el globo del navegador. */}
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-space-lg">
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
          id={EMAIL_FIELD_ID}
          label="Correo"
          type="email"
          autoComplete="email"
          placeholder="nombre@correo.com"
          hint="Te escribiremos aquí para avisarte de tus entrenamientos."
          value={email}
          onChange={(event) => handleEmailChange(event.target.value)}
          onBlur={() => setEmailInvalid(!isValidEmail(email))}
          invalid={emailInvalid}
          errorMessage={EMAIL_ERROR}
        />
        <Button type="submit" iconStart={IconDeviceFloppy} className="self-end">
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

export default Profile
