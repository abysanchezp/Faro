import { IconDeviceFloppy, IconMail, IconUser } from '@tabler/icons-react'
import { useId, useState, type FormEvent } from 'react'
import { Button, Card, Input, Toast } from '@/components'

// Pantalla para editar el perfil de faro-training: el nombre y el correo.
// Hecha solo con componentes de Faro. Los datos son de ejemplo: todavía no se
// guardan en ningún sitio.

export const titulo = 'Editar perfil'

// Comprobación sencilla del formato: algo, una arroba, algo, un punto y algo, sin espacios.
const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function emailValido(email: string) {
  return formatoEmail.test(email.trim())
}

export default function Perfil() {
  const [name, setName] = useState('Marta López')
  const [email, setEmail] = useState('marta@correo.com')
  // El error se enseña al salir del campo o al guardar, no mientras se escribe
  // (guía del contrato de Input).
  const [showEmailError, setShowEmailError] = useState(false)
  const [saved, setSaved] = useState(false)
  const emailId = useId()

  const emailInvalid = showEmailError && !emailValido(email)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!emailValido(email)) {
      setShowEmailError(true)
      setSaved(false)
      // El foco va al campo con el error, para que se pueda corregir enseguida.
      document.getElementById(emailId)?.focus()
      return
    }
    setShowEmailError(false)
    setSaved(true)
  }

  return (
    <main className="mx-auto flex w-full max-w-size-container-sm flex-col gap-space-xl p-space-lg">
      <h1 className="text-heading text-text-neutral">Tu perfil</h1>

      {/* noValidate: el error lo explica la pantalla, con su texto, y no el aviso del navegador. */}
      <form noValidate onSubmit={handleSubmit}>
        <Card
          headingLevel={2}
          heading="Datos personales"
          description="Así te saludamos en la app y aquí te escribimos."
          footer={
            <Button type="submit" iconStart={IconDeviceFloppy}>
              Guardar cambios
            </Button>
          }
        >
          <div className="flex flex-col gap-space-lg">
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
              hint="Te enviaremos aquí los avisos de tus entrenamientos."
              invalid={emailInvalid}
              errorMessage="Escribe un correo con @ y un punto, por ejemplo nombre@correo.com."
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                setSaved(false)
                // Si ya había un error y la persona lo corrige, el error se quita.
                if (showEmailError && emailValido(event.target.value)) setShowEmailError(false)
              }}
              onBlur={() => setShowEmailError(!emailValido(email))}
            />
          </div>
        </Card>
      </form>

      {saved && (
        <Toast color="success" heading="Perfil guardado" onClose={() => setSaved(false)}>
          Tus cambios ya están guardados.
        </Toast>
      )}
    </main>
  )
}
