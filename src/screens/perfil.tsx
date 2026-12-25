import { IconCheck, IconDeviceFloppy, IconMail, IconUser } from '@tabler/icons-react'
import { useState, type FormEvent } from 'react'
import { Button, Card, Input } from '../components'

// Pantalla para editar el perfil de la usuaria: nombre y email.
// Los datos son de ejemplo: todavía no se guardan en ningún sitio.

export const titulo = 'Editar perfil'

const perfilInicial = { nombre: 'Lucía Martín', email: 'lucia@correo.es' }

// Comprobación sencilla: algo, una @, algo, un punto y algo, sin espacios.
const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function errorDeEmail(email: string) {
  const limpio = email.trim()
  if (!limpio) return 'Escribe tu email.'
  if (!formatoEmail.test(limpio)) return 'Este email no es válido. Revisa que tenga la forma nombre@correo.es.'
  return undefined
}

function errorDeNombre(nombre: string) {
  return nombre.trim() ? undefined : 'Escribe tu nombre.'
}

function Perfil() {
  const [nombre, setNombre] = useState(perfilInicial.nombre)
  const [email, setEmail] = useState(perfilInicial.email)
  // Los errores solo se enseñan cuando la usuaria sale del campo o pulsa Guardar,
  // para no marcar en rojo algo que todavía está escribiendo.
  const [revisado, setRevisado] = useState({ nombre: false, email: false })
  const [guardado, setGuardado] = useState(false)

  const errores = { nombre: errorDeNombre(nombre), email: errorDeEmail(email) }

  function alGuardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    setRevisado({ nombre: true, email: true })

    if (errores.nombre || errores.email) {
      setGuardado(false)
      // Lleva el foco al primer campo con error.
      const primero = errores.nombre ? 'perfil-nombre' : 'perfil-email'
      document.getElementById(primero)?.focus()
      return
    }
    setGuardado(true)
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6 px-4 py-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">Editar perfil</h1>
        <p className="text-gray-600">Mantén al día tus datos para que podamos escribirte.</p>
      </header>

      <Card>
        <form noValidate onSubmit={alGuardar} className="flex flex-col gap-5">
          <Input
            id="perfil-nombre"
            label="Nombre"
            icon={IconUser}
            autoComplete="name"
            value={nombre}
            onChange={(evento) => {
              setNombre(evento.target.value)
              setGuardado(false)
            }}
            onBlur={() => setRevisado((r) => ({ ...r, nombre: true }))}
            error={revisado.nombre ? errores.nombre : undefined}
          />

          <Input
            id="perfil-email"
            type="email"
            label="Email"
            icon={IconMail}
            autoComplete="email"
            inputMode="email"
            hint="Te enviaremos aquí los avisos de tus revisiones."
            value={email}
            onChange={(evento) => {
              setEmail(evento.target.value)
              setGuardado(false)
            }}
            onBlur={() => setRevisado((r) => ({ ...r, email: true }))}
            error={revisado.email ? errores.email : undefined}
          />

          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" icon={IconDeviceFloppy}>
              Guardar cambios
            </Button>
            <p role="status" className="flex items-center gap-1 text-sm text-green-800">
              {guardado && (
                <>
                  <IconCheck size={16} stroke={2} aria-hidden="true" />
                  Cambios guardados
                </>
              )}
            </p>
          </div>
        </form>
      </Card>
    </div>
  )
}

export default Perfil
