import { IconCheck, IconMail, IconUser } from '@tabler/icons-react'
import { useState, type FormEvent } from 'react'
import { Badge, Button, Card, Input } from '../components'

// Pantalla para editar el perfil de la usuaria: nombre y email.
// Si el email no es válido, el campo muestra un error. Los datos no se guardan
// en ningún sitio todavía: es una pantalla de ejemplo.

export const titulo = 'Editar perfil'

const idEmail = 'perfil-email'

const perfilInicial = { nombre: 'Lucía Martín', email: 'lucia@correo.es' }

// Comprobación sencilla: algo, una @, algo, un punto y algo, sin espacios.
const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function errorDeEmail(email: string) {
  const limpio = email.trim()
  if (!limpio) return 'Escribe tu email.'
  if (!formatoEmail.test(limpio)) return 'El email no es válido. Revisa que tenga este formato: nombre@correo.es'
  return undefined
}

function Perfil() {
  const [nombre, setNombre] = useState(perfilInicial.nombre)
  const [email, setEmail] = useState(perfilInicial.email)
  // El error solo se enseña cuando la usuaria sale del campo o pulsa Guardar,
  // para no marcarlo en rojo mientras todavía está escribiendo.
  const [mostrarErrorEmail, setMostrarErrorEmail] = useState(false)
  const [guardado, setGuardado] = useState(false)

  const error = mostrarErrorEmail ? errorDeEmail(email) : undefined

  function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    if (errorDeEmail(email)) {
      setMostrarErrorEmail(true)
      setGuardado(false)
      document.getElementById(idEmail)?.focus()
      return
    }
    setGuardado(true)
  }

  function descartar() {
    setNombre(perfilInicial.nombre)
    setEmail(perfilInicial.email)
    setMostrarErrorEmail(false)
    setGuardado(false)
  }

  return (
    <main className="mx-auto max-w-lg p-4">
      <form onSubmit={guardar} noValidate aria-label="Editar perfil">
        <Card
          title="Editar perfil"
          description="Cambia tu nombre o tu email. Los usaremos para dirigirnos a ti y para avisarte de tus revisiones."
          icon={IconUser}
          footer={
            <>
              <Button type="submit">Guardar cambios</Button>
              <Button variant="ghost" onClick={descartar}>
                Descartar
              </Button>
              <span role="status">
                {guardado && (
                  <Badge color="green" icon={IconCheck}>
                    Cambios guardados
                  </Badge>
                )}
              </span>
            </>
          }
        >
          <div className="flex flex-col gap-4">
            <Input
              label="Nombre"
              name="nombre"
              autoComplete="name"
              icon={IconUser}
              value={nombre}
              onChange={(e) => {
                setNombre(e.target.value)
                setGuardado(false)
              }}
            />
            <Input
              id={idEmail}
              label="Email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              icon={IconMail}
              hint="Te enviaremos aquí los avisos de tus revisiones mensuales."
              error={error}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setGuardado(false)
              }}
              onBlur={() => setMostrarErrorEmail(true)}
            />
          </div>
        </Card>
      </form>
    </main>
  )
}

export default Perfil
