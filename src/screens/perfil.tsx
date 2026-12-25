import { IconMail, IconUser } from '@tabler/icons-react'
import { useState, type FormEvent } from 'react'
import { Button, Input, Toast } from '@/components'

// Pantalla para editar el perfil: el nombre y el correo electrónico.
// Hecha solo con componentes de Faro. Guardar es de ejemplo: no hay ningún servidor conectado.
//
// Los errores se muestran al salir del campo o al pulsar Guardar, nunca mientras se escribe
// por primera vez. Una vez mostrados, se actualizan al escribir, para que la persona vea
// enseguida que ya está bien.

export const titulo = 'Editar perfil'

// Comprobación sencilla: algo, una arroba, algo, un punto y algo, sin espacios.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function nameError(name: string) {
  return name.trim() ? undefined : 'Escribe tu nombre.'
}

function emailError(email: string) {
  if (!email.trim()) return 'Escribe tu correo electrónico.'
  if (!EMAIL_PATTERN.test(email.trim())) return 'El correo no es válido. Revisa que tenga una @ y un dominio, como nombre@correo.com.'
  return undefined
}

export default function ProfileScreen() {
  const [name, setName] = useState('Carmen')
  const [email, setEmail] = useState('carmen@correo.com')
  const [showNameError, setShowNameError] = useState(false)
  const [showEmailError, setShowEmailError] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const currentNameError = nameError(name)
  const currentEmailError = emailError(email)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setShowNameError(true)
    setShowEmailError(true)
    setSaved(false)

    // El foco va al primer campo con error, para que la persona lo encuentre y lo oiga.
    if (currentNameError) return document.getElementById('profile-name')?.focus()
    if (currentEmailError) return document.getElementById('profile-email')?.focus()

    setIsSaving(true)
    window.setTimeout(() => {
      setIsSaving(false)
      setSaved(true)
    }, 800)
  }

  return (
    <main className="mx-auto flex w-full max-w-size-container-sm flex-col gap-space-xl p-space-lg">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading text-text-neutral">Editar perfil</h1>
        <p className="text-body text-text-neutral-subtle">Cambia tu nombre o tu correo y pulsa Guardar.</p>
      </header>

      {/* noValidate: el error lo explica el propio campo, en lugar del globo del navegador. */}
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-space-lg">
        <Input
          id="profile-name"
          label="Nombre"
          name="name"
          autoComplete="name"
          iconStart={IconUser}
          required
          value={name}
          onChange={(event) => {
            setName(event.target.value)
            setSaved(false)
          }}
          onBlur={() => setShowNameError(true)}
          invalid={showNameError && !!currentNameError}
          errorMessage={currentNameError}
        />

        <Input
          id="profile-email"
          label="Correo electrónico"
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          iconStart={IconMail}
          required
          hint="Te enviaremos aquí los avisos de tus entrenamientos."
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            setSaved(false)
          }}
          onBlur={() => setShowEmailError(true)}
          invalid={showEmailError && !!currentEmailError}
          errorMessage={currentEmailError}
        />

        <div className="flex justify-end">
          <Button type="submit" isLoading={isSaving}>
            Guardar
          </Button>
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
