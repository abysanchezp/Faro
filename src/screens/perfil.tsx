import { IconCheck, IconDeviceFloppy, IconMail, IconUser } from '@tabler/icons-react'
import { useState, type FormEvent } from 'react'
import { Button, Card, Input } from '../components'

// Pantalla para editar el perfil de la usuaria (nombre y email), hecha solo
// con los componentes actuales de Faro. Los datos son de ejemplo: todavía no
// se guardan en ningún sitio.

export const titulo = 'Perfil'

const perfilInicial = { nombre: 'Lucía Martín', email: 'lucia@correo.es' }

// Comprobación sencilla: algo, una @, algo, un punto y algo, sin espacios.
const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validarNombre(nombre: string) {
  return nombre.trim() ? undefined : 'Escribe tu nombre.'
}

function validarEmail(email: string) {
  const limpio = email.trim()
  if (!limpio) return 'Escribe tu email.'
  if (!formatoEmail.test(limpio)) return 'Este email no es válido. Revisa que tenga @ y un dominio, por ejemplo nombre@correo.es.'
  return undefined
}

function Perfil() {
  const [nombre, setNombre] = useState(perfilInicial.nombre)
  const [email, setEmail] = useState(perfilInicial.email)
  // Los errores solo se enseñan cuando la usuaria sale del campo o pulsa Guardar,
  // no mientras escribe.
  const [tocados, setTocados] = useState({ nombre: false, email: false })
  const [guardado, setGuardado] = useState(false)

  const errorNombre = tocados.nombre ? validarNombre(nombre) : undefined
  const errorEmail = tocados.email ? validarEmail(email) : undefined

  function alGuardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    setTocados({ nombre: true, email: true })

    // Si hay errores, el foco va al primer campo que falla.
    if (validarNombre(nombre)) return document.getElementById('perfil-nombre')?.focus()
    if (validarEmail(email)) return document.getElementById('perfil-email')?.focus()

    setNombre(nombre.trim())
    setEmail(email.trim())
    setGuardado(true)
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6 px-4 py-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">Editar perfil</h1>
        <p className="text-base text-gray-600">Cambia tu nombre y el email con el que entras en faro-training.</p>
      </header>

      <Card>
        <form noValidate onSubmit={alGuardar} className="flex flex-col gap-5">
          <Input
            id="perfil-nombre"
            label="Nombre"
            icon={IconUser}
            size="lg"
            autoComplete="name"
            value={nombre}
            error={errorNombre}
            onChange={(evento) => {
              setNombre(evento.target.value)
              setGuardado(false)
            }}
            onBlur={() => setTocados((t) => ({ ...t, nombre: true }))}
          />

          <Input
            id="perfil-email"
            label="Email"
            type="email"
            icon={IconMail}
            size="lg"
            autoComplete="email"
            inputMode="email"
            hint="Te escribiremos aquí para tus revisiones mensuales."
            value={email}
            error={errorEmail}
            onChange={(evento) => {
              setEmail(evento.target.value)
              setGuardado(false)
            }}
            onBlur={() => setTocados((t) => ({ ...t, email: true }))}
          />

          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" size="lg" icon={IconDeviceFloppy}>
              Guardar cambios
            </Button>
            <p role="status" className="flex items-center gap-1 text-base text-green-800">
              {guardado && (
                <>
                  <IconCheck size={18} stroke={2} aria-hidden="true" />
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
