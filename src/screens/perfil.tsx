import { IconDeviceFloppy, IconMail, IconUser } from '@tabler/icons-react'
import { useId, useState, type FormEvent } from 'react'
import { Button, Input, Toast } from '@/components'

// Pantalla para editar el perfil: el nombre y el correo de la persona.
// Hecha solo con componentes de Faro. Guardar es de ejemplo: todavía no hay
// ningún servidor conectado, así que solo se muestra el aviso de que se ha guardado.

export const titulo = 'Editar perfil'

// Comprobación sencilla del formato: algo, una arroba, algo, un punto y algo, sin espacios.
const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateName(name: string) {
  return name.trim() ? undefined : 'Escribe tu nombre.'
}

function validateEmail(email: string) {
  if (!email.trim()) return 'Escribe tu correo.'
  if (!formatoEmail.test(email.trim())) return 'Escribe un correo con el formato nombre@correo.com.'
  return undefined
}

function Perfil() {
  const [name, setName] = useState('Lucía')
  const [email, setEmail] = useState('lucia@correo.com')
  // Los errores se muestran al salir del campo o al guardar, no mientras se escribe
  // (guidelines del contrato de Input). Si un campo ya tiene error, se actualiza al escribir
  // para que desaparezca en cuanto se arregla.
  const [nameError, setNameError] = useState<string>()
  const [emailError, setEmailError] = useState<string>()
  const [saved, setSaved] = useState(false)
  const nameId = useId()
  const emailId = useId()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextNameError = validateName(name)
    const nextEmailError = validateEmail(email)
    setNameError(nextNameError)
    setEmailError(nextEmailError)

    if (nextNameError || nextEmailError) {
      setSaved(false)
      // El foco va al primer campo con error, para que se oiga y se pueda corregir.
      document.getElementById(nextNameError ? nameId : emailId)?.focus()
      return
    }

    setSaved(true)
  }

  return (
    <main className="mx-auto flex max-w-size-container-sm flex-col gap-space-lg p-space-lg">
      <div className="flex flex-col gap-space-xs">
        <h1 className="text-heading">Editar perfil</h1>
        <p className="text-body text-text-neutral-subtle">Cambia cómo te llamamos y dónde te escribimos.</p>
      </div>

      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-space-md">
        <Input
          id={nameId}
          label="Nombre"
          name="name"
          autoComplete="name"
          iconStart={IconUser}
          value={name}
          invalid={Boolean(nameError)}
          errorMessage={nameError}
          onChange={(event) => {
            setName(event.target.value)
            setSaved(false)
            if (nameError) setNameError(validateName(event.target.value))
          }}
          onBlur={() => setNameError(validateName(name))}
        />

        <Input
          id={emailId}
          label="Correo"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="nombre@correo.com"
          hint="Aquí te llegan los avisos de tus entrenamientos."
          iconStart={IconMail}
          value={email}
          invalid={Boolean(emailError)}
          errorMessage={emailError}
          onChange={(event) => {
            setEmail(event.target.value)
            setSaved(false)
            if (emailError) setEmailError(validateEmail(event.target.value))
          }}
          onBlur={() => setEmailError(validateEmail(email))}
        />

        <Button type="submit" iconStart={IconDeviceFloppy} className="self-start">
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

export default Perfil
