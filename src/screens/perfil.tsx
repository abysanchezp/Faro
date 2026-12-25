import { IconCircleCheck, IconDeviceFloppy, IconMail, IconUser } from '@tabler/icons-react'
import { useState, type FormEvent } from 'react'
import { Button, Card, Input } from '../components'

// Pantalla para editar el perfil de la usuaria: nombre y email.
// Hecha solo con los componentes actuales de Faro. Todavía no se guarda en
// ningún sitio de verdad: al pulsar «Guardar» solo se muestra un aviso.

export const titulo = 'Editar perfil'

// Comprobación sencilla: algo, una @, algo, un punto y algo, sin espacios.
const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function errorDeNombre(nombre: string) {
  return nombre.trim() ? undefined : 'Escribe tu nombre.'
}

function errorDeEmail(email: string) {
  const limpio = email.trim()
  if (!limpio) return 'Escribe tu email.'
  if (!formatoEmail.test(limpio)) return 'Este email no es válido. Revisa que tenga una @ y un dominio, por ejemplo nombre@correo.es.'
  return undefined
}

function Perfil() {
  const [guardado, setGuardado] = useState({ nombre: 'Lucía Martín', email: 'lucia.martin@correo.es' })
  const [nombre, setNombre] = useState(guardado.nombre)
  const [email, setEmail] = useState(guardado.email)
  // Los errores solo se enseñan cuando la usuaria sale del campo o pulsa «Guardar»,
  // para no marcar en rojo algo que todavía está escribiendo.
  const [tocados, setTocados] = useState({ nombre: false, email: false })
  const [avisoGuardado, setAvisoGuardado] = useState(false)

  const errorNombre = tocados.nombre ? errorDeNombre(nombre) : undefined
  const errorEmail = tocados.email ? errorDeEmail(email) : undefined
  const hayCambios = nombre.trim() !== guardado.nombre || email.trim() !== guardado.email

  function alGuardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    setTocados({ nombre: true, email: true })

    // Si hay algún error, se lleva el foco al primer campo con problemas.
    if (errorDeNombre(nombre)) return document.getElementById('perfil-nombre')?.focus()
    if (errorDeEmail(email)) return document.getElementById('perfil-email')?.focus()

    setGuardado({ nombre: nombre.trim(), email: email.trim() })
    setNombre(nombre.trim())
    setEmail(email.trim())
    setAvisoGuardado(true)
  }

  function alDescartar() {
    setNombre(guardado.nombre)
    setEmail(guardado.email)
    setTocados({ nombre: false, email: false })
    setAvisoGuardado(false)
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6 px-4 py-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">Editar perfil</h1>
        <p className="text-base text-gray-600">Cambia tu nombre o el email con el que entras en faro-training.</p>
      </header>

      <Card>
        <form onSubmit={alGuardar} noValidate className="flex flex-col gap-5">
          <Input
            id="perfil-nombre"
            label="Nombre"
            icon={IconUser}
            size="lg"
            autoComplete="name"
            required
            value={nombre}
            error={errorNombre}
            onChange={(evento) => {
              setNombre(evento.target.value)
              setAvisoGuardado(false)
            }}
            onBlur={() => setTocados((t) => ({ ...t, nombre: true }))}
          />

          <Input
            id="perfil-email"
            label="Email"
            type="email"
            inputMode="email"
            icon={IconMail}
            size="lg"
            autoComplete="email"
            required
            value={email}
            error={errorEmail}
            hint="Lo usamos para enviarte tus revisiones mensuales."
            onChange={(evento) => {
              setEmail(evento.target.value)
              setAvisoGuardado(false)
            }}
            onBlur={() => setTocados((t) => ({ ...t, email: true }))}
          />

          <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
            <Button variant="ghost" size="lg" onClick={alDescartar} disabled={!hayCambios}>
              Descartar cambios
            </Button>
            <Button type="submit" size="lg" icon={IconDeviceFloppy} disabled={!hayCambios}>
              Guardar
            </Button>
          </div>
        </form>
      </Card>

      <div role="status" aria-live="polite">
        {avisoGuardado && (
          <p className="flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-base text-green-900">
            <IconCircleCheck size={20} stroke={2} aria-hidden="true" className="shrink-0" />
            Tus datos se han guardado.
          </p>
        )}
      </div>
    </div>
  )
}

export default Perfil
