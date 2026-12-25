import { IconMail, IconUser } from '@tabler/icons-react'
import { useId, useState, type FormEvent } from 'react'
import { Button, Input, Toast } from '@/components'

// Pantalla para editar el perfil: el nombre y el correo de la persona.
// Los datos son de ejemplo: todavía no se guardan en ningún sitio.
// Los errores se muestran al salir del campo o al enviar, no mientras se escribe
// (guidelines de contracts/input.json). Si la persona corrige un campo con error,
// el error se quita en cuanto el valor vuelve a ser válido.

export const titulo = 'Perfil'

// Una comprobación sencilla: algo, una arroba, algo, un punto y algo, sin espacios.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Field = 'name' | 'email'
type Errors = Partial<Record<Field, string>>

function validate(field: Field, value: string): string | undefined {
  const clean = value.trim()
  if (field === 'name') {
    return clean ? undefined : 'Escribe tu nombre.'
  }
  if (!clean) return 'Escribe tu correo.'
  return EMAIL_PATTERN.test(clean) ? undefined : 'Escribe un correo con este formato: nombre@correo.com.'
}

function Profile() {
  const [values, setValues] = useState<Record<Field, string>>({ name: 'Marta López', email: 'marta@correo.com' })
  const [errors, setErrors] = useState<Errors>({})
  const [isSaving, setIsSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const formId = useId()
  const ids: Record<Field, string> = { name: `${formId}-name`, email: `${formId}-email` }

  function handleChange(field: Field, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    setSaved(false)
    // Mientras se escribe no aparece ningún error nuevo; solo se quita el que ya había si se ha corregido.
    if (errors[field] && !validate(field, value)) {
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
  }

  function handleBlur(field: Field) {
    setErrors((current) => ({ ...current, [field]: validate(field, values[field]) }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSaving) return
    const next: Errors = { name: validate('name', values.name), email: validate('email', values.email) }
    setErrors(next)

    // Si hay errores, el foco va al primer campo que falla, para que se pueda corregir sin buscarlo.
    const firstInvalid = (['name', 'email'] as const).find((field) => next[field])
    if (firstInvalid) {
      document.getElementById(ids[firstInvalid])?.focus()
      return
    }

    // Guardado de ejemplo: se simula una espera corta.
    setIsSaving(true)
    window.setTimeout(() => {
      setIsSaving(false)
      setSaved(true)
    }, 800)
  }

  return (
    <main className="mx-auto flex w-full max-w-size-container-sm flex-col gap-space-xl p-space-lg">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading text-text-neutral">Tu perfil</h1>
        <p className="text-body text-text-neutral-subtle">Revisa tus datos y guarda los cambios.</p>
      </header>

      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-space-lg">
        <Input
          id={ids.name}
          label="Nombre"
          name="name"
          autoComplete="name"
          iconStart={IconUser}
          value={values.name}
          onChange={(event) => handleChange('name', event.target.value)}
          onBlur={() => handleBlur('name')}
          invalid={Boolean(errors.name)}
          errorMessage={errors.name}
        />
        <Input
          id={ids.email}
          label="Correo"
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          placeholder="nombre@correo.com"
          hint="Lo usamos para enviarte tu plan. No lo compartiremos con nadie."
          iconStart={IconMail}
          value={values.email}
          onChange={(event) => handleChange('email', event.target.value)}
          onBlur={() => handleBlur('email')}
          invalid={Boolean(errors.email)}
          errorMessage={errors.email}
        />
        <div className="flex justify-end">
          <Button type="submit" variant="primary" isLoading={isSaving}>
            Guardar cambios
          </Button>
        </div>
      </form>

      {saved && (
        <Toast color="success" heading="Perfil guardado" onClose={() => setSaved(false)}>
          Tus datos están al día.
        </Toast>
      )}
    </main>
  )
}

export default Profile
