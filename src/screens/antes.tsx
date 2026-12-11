import {
  IconApple,
  IconBarbell,
  IconMessageChatbot,
  IconMoodSmile,
  IconSend,
  IconTrash,
} from '@tabler/icons-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Badge, Button, Card, Input } from '../components'

// Pantalla del asistente de IA de faro-training, hecha solo con los
// componentes actuales de Faro. Las respuestas son de ejemplo: todavía no
// hay ningún asistente de verdad conectado.

export const titulo = 'Asistente (antes)'

interface Mensaje {
  id: number
  autor: 'usuaria' | 'asistente'
  texto: string
  hora: string
}

const sugerencias = [
  { texto: '¿Cuánto entreno hoy?', icono: IconBarbell },
  { texto: '¿Qué ceno si me falta hierro?', icono: IconApple },
  { texto: 'Hoy me siento estresada', icono: IconMoodSmile },
]

const respuestas: Record<string, string> = {
  '¿Cuánto entreno hoy?':
    'Hoy te tocan 35 minutos de fuerza de tren inferior: sentadillas, zancadas y puente de glúteo. Ayudan a cuidar la densidad de los huesos.',
  '¿Qué ceno si me falta hierro?':
    'Te propongo lentejas con espinacas y un poco de pimiento rojo. La vitamina C del pimiento ayuda a absorber mejor el hierro.',
  'Hoy me siento estresada':
    'Gracias por contármelo. Hoy cambiaría la sesión intensa por 20 minutos de paseo y 10 de estiramientos suaves. ¿Te parece bien?',
}

const respuestaGenerica =
  'Lo apunto. Esta es una respuesta de ejemplo: el asistente de verdad todavía no está conectado.'

function horaActual() {
  return new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
}

function Burbuja({ mensaje }: { mensaje: Mensaje }) {
  const esUsuaria = mensaje.autor === 'usuaria'
  return (
    <li className={`flex flex-col gap-1 ${esUsuaria ? 'items-end' : 'items-start'}`}>
      <div
        className={[
          'max-w-[80%] rounded-2xl px-4 py-2.5 text-base',
          esUsuaria ? 'rounded-br-sm bg-background-brand text-white' : 'rounded-bl-sm bg-gray-100 text-gray-900',
        ].join(' ')}
      >
        <span className="sr-only">{esUsuaria ? 'Tú dices: ' : 'El asistente dice: '}</span>
        {mensaje.texto}
      </div>
      <span className="px-1 text-xs text-gray-500">{mensaje.hora}</span>
    </li>
  )
}

function Antes() {
  const [mensajes, setMensajes] = useState<Mensaje[]>([])
  const [borrador, setBorrador] = useState('')
  const [pensando, setPensando] = useState(false)
  const finalRef = useRef<HTMLDivElement>(null)
  const temporizador = useRef<number | undefined>(undefined)

  useEffect(() => {
    finalRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [mensajes, pensando])

  useEffect(() => () => window.clearTimeout(temporizador.current), [])

  function enviar(texto: string) {
    const limpio = texto.trim()
    if (!limpio || pensando) return

    setMensajes((anteriores) => [
      ...anteriores,
      { id: Date.now(), autor: 'usuaria', texto: limpio, hora: horaActual() },
    ])
    setBorrador('')
    setPensando(true)

    temporizador.current = window.setTimeout(() => {
      setMensajes((anteriores) => [
        ...anteriores,
        {
          id: Date.now(),
          autor: 'asistente',
          texto: respuestas[limpio] ?? respuestaGenerica,
          hora: horaActual(),
        },
      ])
      setPensando(false)
    }, 900)
  }

  function alEnviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    enviar(borrador)
  }

  function vaciar() {
    window.clearTimeout(temporizador.current)
    setMensajes([])
    setPensando(false)
  }

  const vacio = mensajes.length === 0 && !pensando

  return (
    <div className="mx-auto flex h-full max-w-3xl flex-col">
      <header className="flex shrink-0 items-center gap-3 border-b border-gray-200 px-4 py-3">
        <h1 className="flex-1 text-lg font-semibold">Asistente</h1>
        <Badge color="success" size="sm">En línea</Badge>
        {!vacio && (
          <Button variant="ghost" size="sm" iconStart={IconTrash} onClick={vaciar}>
            Vaciar
          </Button>
        )}
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6">
        {vacio ? (
          <div className="flex h-full items-center justify-center">
            <Card
              variant="ghost"
              icon={IconMessageChatbot}
              heading="¿En qué te ayudo hoy?"
              description="Pregúntame por tus entrenamientos, tus comidas o cómo te sientes."
              footer={sugerencias.map(({ texto, icono }) => (
                <Button key={texto} variant="secondary" size="sm" iconStart={icono} onClick={() => enviar(texto)}>
                  {texto}
                </Button>
              ))}
              className="max-w-md"
            />
          </div>
        ) : (
          <ol role="log" aria-live="polite" aria-label="Conversación" className="flex flex-col gap-4">
            {mensajes.map((mensaje) => (
              <Burbuja key={mensaje.id} mensaje={mensaje} />
            ))}
            {pensando && (
              <li className="flex items-start">
                <div className="rounded-2xl rounded-bl-sm bg-gray-100 px-4 py-2.5 text-gray-600">
                  Escribiendo…
                </div>
              </li>
            )}
          </ol>
        )}
        <div ref={finalRef} />
      </div>

      <form onSubmit={alEnviar} className="flex shrink-0 items-end gap-2 border-t border-gray-200 px-4 py-3">
        <Input
          label="Mensaje para el asistente"
          placeholder="Escribe tu mensaje…"
          autoComplete="off"
          value={borrador}
          onChange={(evento) => setBorrador(evento.target.value)}
          className="flex-1"
        />
        <Button
          type="submit"
          iconOnly
          icon={IconSend}
          aria-label="Enviar"
          isLoading={pensando}
          disabled={!borrador.trim()}
        />
      </form>
    </div>
  )
}

export default Antes
