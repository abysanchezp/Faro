import {
  IconCalendarEvent,
  IconCalendarOff,
  IconClock,
  IconMapPin,
  IconX,
} from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card } from '../components'

// Pantalla de citas de faro-training, hecha solo con los componentes actuales
// de Faro. Las citas son de ejemplo: todavía no hay datos reales conectados.
//
// El botón «Cancelar cita» usa la variante `danger` de Button, que es la que
// Faro reserva para las acciones peligrosas. No se escriben colores ni radios
// a mano en la pantalla: si se quiere otro rojo u otra forma, hay que cambiarlo
// en el token `danger` o en el componente Button, no aquí.

export const titulo = 'Citas'

interface Cita {
  id: number
  tipo: string
  profesional: string
  fecha: string
  hora: string
  lugar: string
}

const citas: Cita[] = [
  {
    id: 1,
    tipo: 'Revisión mensual de objetivos',
    profesional: 'Laura Gómez, entrenadora',
    fecha: 'Lunes, 11 de enero',
    hora: '10:00',
    lugar: 'Videollamada',
  },
  {
    id: 2,
    tipo: 'Consulta de nutrición',
    profesional: 'Marta Ruiz, nutricionista',
    fecha: 'Jueves, 14 de enero',
    hora: '17:30',
    lugar: 'Centro Faro, sala 2',
  },
  {
    id: 3,
    tipo: 'Resultados de la densitometría',
    profesional: 'Dra. Elena Sanz',
    fecha: 'Martes, 26 de enero',
    hora: '09:15',
    lugar: 'Centro Faro, consulta 4',
  },
]

function Dato({ icono: Icono, children }: { icono: typeof IconClock; children: string }) {
  return (
    <li className="flex items-center gap-2">
      <Icono size={18} stroke={1.75} aria-hidden="true" className="shrink-0 text-gray-500" />
      {children}
    </li>
  )
}

function Citas() {
  const [canceladas, setCanceladas] = useState<number[]>([])

  function cancelar(id: number) {
    setCanceladas((anteriores) => [...anteriores, id])
  }

  function deshacer(id: number) {
    setCanceladas((anteriores) => anteriores.filter((otra) => otra !== id))
  }

  function restaurar() {
    setCanceladas([])
  }

  const pendientes = citas.filter((cita) => !canceladas.includes(cita.id))

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6">
      <header className="flex items-center gap-3">
        <h1 className="flex-1 text-2xl font-semibold">Mis citas</h1>
        <Badge color="teal">
          {pendientes.length === 1 ? '1 pendiente' : `${pendientes.length} pendientes`}
        </Badge>
      </header>

      {pendientes.length === 0 && (
        <Card
          variant="filled"
          icon={IconCalendarOff}
          title="No tienes citas pendientes"
          description="Cuando reserves una revisión o una consulta, aparecerá aquí."
          footer={
            <Button variant="outline" size="sm" onClick={restaurar}>
              Recuperar las citas de ejemplo
            </Button>
          }
        />
      )}

      <ul aria-label="Citas" className="flex flex-col gap-4">
        {citas.map((cita) => {
          const cancelada = canceladas.includes(cita.id)
          return (
            <li key={cita.id}>
              <Card
                icon={IconCalendarEvent}
                title={cita.tipo}
                description={cita.profesional}
                footer={
                  cancelada ? (
                    <>
                      <Badge color="red" variant="outline">Cancelada</Badge>
                      <Button variant="ghost" size="sm" onClick={() => deshacer(cita.id)}>
                        Deshacer
                      </Button>
                    </>
                  ) : (
                    <Button variant="danger" icon={IconX} onClick={() => cancelar(cita.id)}>
                      Cancelar cita
                    </Button>
                  )
                }
              >
                <ul className="flex flex-col gap-2 text-base text-gray-700">
                  <Dato icono={IconClock}>{`${cita.fecha} · ${cita.hora}`}</Dato>
                  <Dato icono={IconMapPin}>{cita.lugar}</Dato>
                </ul>
              </Card>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default Citas
