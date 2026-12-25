import { IconCheck, IconMail, IconUser } from '@tabler/icons-react'
import { useState, type FormEvent } from 'react'
import { Button, Card, Input } from '../components'

// Pantalla para que la usuaria edite su perfil: nombre y correo.
// Hecha solo con los componentes actuales de Faro. Los cambios no se guardan
// en ningún sitio: todavía no hay ninguna cuenta de verdad conectada.

export const titulo = 'Editar perfil'

const perfilInicial = { nombre: 'Carmen López', email: 'carmen@correo.com' }

// Comprobación sencilla: algo, una @, algo, un punto y algo, sin espacios.
const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function errorNombre(nombre: string) {
  return nombre.trim() ? undefined : 'Escribe tu nombre.'
}

function errorEmail(email: string) {
  if (!email.trim()) return 'Escribe tu correo electrónico.'
  if (!formatoEmail.test(email.trim())) return 'El correo no es válido. Revisa que tenga la forma nombre@correo.com.'
  return undefined
}

function Perfil() {
  // Último perfil guardado: sirve para saber si hay cambios y para descartarlos.
  const [perfil, setPerfil] = useState(perfilInicial)
  const [nombre, setNombre] = useState(perfilInicial.nombre)
  const [email, setEmail] = useState(perfilInicial.email)
  // Cada campo solo enseña su error cuando la usuaria ha salido de él o ha pulsado Guardar,
  // para no marcarlo en rojo mientras todavía está escribiendo.
  const [tocados, setTocados] = useState({ nombre: false, email: false })
  const [guardado, setGuardado] = useState(false)

  const errores = { nombre: errorNombre(nombre), email: errorEmail(email) }
  const hayCambios = nombre !== perfil.nombre || email !== perfil.email

  function alGuardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    setTocados({ nombre: true, email: true })

    if (errores.nombre || errores.email) {
      // Lleva el foco al primer campo con error para que se vea qué falta.
      const primero = errores.nombre ? 'perfil-nombre' : 'perfil-email'
      document.getElementById(primero)?.focus()
      return
    }
    setPerfil({ nombre: nombre.trim(), email: email.trim() })
    setNombre(nombre.trim())
    setEmail(email.trim())
    setGuardado(true)
  }

  function descartar() {
    setNombre(perfil.nombre)
    setEmail(perfil.email)
    setTocados({ nombre: false, email: false })
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6 px-4 py-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">Editar perfil</h1>
        <p className="text-gray-600">Mantén tus datos al día para que podamos escribirte.</p>
      </header>

      <form onSubmit={alGuardar} noValidate>
        <Card
          title="Tus datos"
          icon={IconUser}
          footer={
            <>
              <Button type="submit" icon={IconCheck}>
                Guardar cambios
              </Button>
              <Button variant="ghost" onClick={descartar} disabled={!hayCambios}>
                Descartar
              </Button>
            </>
          }
        >
          <div className="flex flex-col gap-5">
            <Input
              id="perfil-nombre"
              label="Nombre"
              autoComplete="name"
              icon={IconUser}
              value={nombre}
              onChange={(evento) => {
                setNombre(evento.target.value)
                setGuardado(false)
              }}
              onBlur={() => setTocados((anteriores) => ({ ...anteriores, nombre: true }))}
              error={tocados.nombre ? errores.nombre : undefined}
            />
            <Input
              id="perfil-email"
              label="Correo electrónico"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="nombre@correo.com"
              icon={IconMail}
              value={email}
              onChange={(evento) => {
                setEmail(evento.target.value)
                setGuardado(false)
              }}
              onBlur={() => setTocados((anteriores) => ({ ...anteriores, email: true }))}
              error={tocados.email ? errores.email : undefined}
              hint="Lo usamos para avisarte de tus revisiones mensuales."
            />
          </div>
        </Card>
      </form>

      <p role="status" className="min-h-6 text-sm text-green-800">
        {guardado && (
          <span className="flex items-center gap-1">
            <IconCheck size={16} stroke={2} aria-hidden="true" />
            Cambios guardados.
          </span>
        )}
      </p>
    </div>
  )
}

export default Perfil
