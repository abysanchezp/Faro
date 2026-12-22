import { IconCalendarEvent, IconCalendarX, IconClock, IconMapPin, IconX } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card } from '../components'

// Pantalla de citas de faro-training, hecha solo con los componentes actuales
// de Faro. Las citas son de ejemplo: todavía no hay datos de verdad conectados.
//
// El botón para cancelar usa la variante 'danger' de Button, que es la que
// Faro reserva para las acciones peligrosas. No lleva colores ni radios
// escritos a mano: así, si cambia el token danger, cambia aquí también.

export const titulo = 'Citas'

interface Cita {
  id: number
  titulo: string
  fecha: string
  hora: string
  lugar: string
}

const citasDeEjemplo: Cita[] = [
  {
    id: 1,
    titulo: 'Revisión mensual de objetivos',
    fecha: 'Lunes, 11 de enero',
    hora: '10:00',
    lugar: 'Videollamada',
  },
  {
    id: 2,
    titulo: 'Análisis de sangre (hierro y vitamina D)',
    fecha: 'Jueves, 14 de enero',
    hora: '08:30',
    lugar: 'Centro de salud',
  },
  {
    id: 3,
    titulo: 'Densitometría ósea',
    fecha: 'Martes, 2 de febrero',
    hora: '12:15',
    lugar: 'Hospital, planta 2',
  },
]

function TarjetaCita({ cita, onCancelar }: { cita: Cita; onCancelar: (id: number) => void }) {
  // Cancelar no se puede deshacer, así que se pide confirmación antes.
  const [confirmando, setConfirmando] = useState(false)

  return (
    <Card
      icon={IconCalendarEvent}
      title={cita.titulo}
      description={
        <span className="flex flex-wrap gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1">
            <IconCalendarEvent size={16} aria-hidden="true" />
            {cita.fecha}
          </span>
          <span className="inline-flex items-center gap-1">
            <IconClock size={16} aria-hidden="true" />
            {cita.hora}
          </span>
          <span className="inline-flex items-center gap-1">
            <IconMapPin size={16} aria-hidden="true" />
            {cita.lugar}
          </span>
        </span>
      }
      footer={
        confirmando ? (
          <>
            <p className="w-full text-sm text-gray-700" role="status">
              ¿Seguro que quieres cancelar esta cita? No se puede deshacer.
            </p>
            <Button variant="danger" icon={IconCalendarX} onClick={() => onCancelar(cita.id)}>
              Sí, cancelar cita
            </Button>
            <Button variant="ghost" onClick={() => setConfirmando(false)}>
              No, mantenerla
            </Button>
          </>
        ) : (
          <Button variant="danger" icon={IconX} onClick={() => setConfirmando(true)}>
            Cancelar cita
          </Button>
        )
      }
    />
  )
}

function Citas() {
  const [citas, setCitas] = useState(citasDeEjemplo)
  const [aviso, setAviso] = useState('')

  function cancelar(id: number) {
    const cancelada = citas.find((cita) => cita.id === id)
    setCitas((anteriores) => anteriores.filter((cita) => cita.id !== id))
    if (cancelada) setAviso(`Has cancelado la cita «${cancelada.titulo}».`)
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6">
      <header className="flex items-center gap-3">
        <h1 className="flex-1 text-2xl font-semibold">Mis citas</h1>
        <Badge color="teal">{citas.length === 1 ? '1 próxima' : `${citas.length} próximas`}</Badge>
      </header>

      <p aria-live="polite" className="text-sm text-gray-700 empty:hidden">
        {aviso}
      </p>

      {citas.length === 0 ? (
        <Card
          variant="filled"
          icon={IconCalendarEvent}
          title="No tienes citas pendientes"
          description="Cuando pidas una revisión o una prueba médica, aparecerá aquí."
        />
      ) : (
        <ul className="flex flex-col gap-4">
          {citas.map((cita) => (
            <li key={cita.id}>
              <TarjetaCita cita={cita} onCancelar={cancelar} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Citas
