import { IconCalendarEvent, IconCalendarX } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card, Dialog, Toast } from '@/components'

// Pantalla de citas de faro-training: la lista de próximas citas, con un botón
// para cancelar cada una. Cancelar no tiene vuelta atrás, así que el botón usa
// variant="error" (los tokens del rol error) y pide confirmación en un Dialog,
// como dice el contrato de Button. Las citas son de ejemplo.

export const titulo = 'Citas'

interface Appointment {
  id: number
  heading: string
  date: string
  place: string
  cancelled: boolean
}

const initialAppointments: Appointment[] = [
  { id: 1, heading: 'Revisión con la nutricionista', date: 'Martes 12 de enero, 10:30', place: 'Consulta online', cancelled: false },
  { id: 2, heading: 'Sesión de fuerza con tu entrenadora', date: 'Jueves 14 de enero, 18:00', place: 'Centro Faro Delicias', cancelled: false },
  { id: 3, heading: 'Consulta de ginecología', date: 'Lunes 18 de enero, 09:15', place: 'Hospital Miguel Servet', cancelled: false },
]

export default function Appointments() {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [toCancel, setToCancel] = useState<Appointment | null>(null)
  const [lastCancelled, setLastCancelled] = useState<Appointment | null>(null)

  const confirmCancel = () => {
    if (!toCancel) return
    setAppointments((list) => list.map((item) => (item.id === toCancel.id ? { ...item, cancelled: true } : item)))
    setLastCancelled(toCancel)
    setToCancel(null)
  }

  return (
    <main className="mx-auto flex w-full max-w-size-container-md flex-col gap-space-lg p-space-lg text-text-neutral">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading">Tus citas</h1>
        <p className="text-body text-text-neutral-subtle">Las próximas citas con tu equipo de Faro.</p>
      </header>

      {lastCancelled && (
        <Toast color="success" heading="Cita cancelada" onClose={() => setLastCancelled(null)}>
          Hemos cancelado «{lastCancelled.heading}». Te lo hemos confirmado por correo.
        </Toast>
      )}

      <ul className="flex flex-col gap-space-md">
        {appointments.map((item) => (
          <li key={item.id}>
            <Card
              headingLevel={2}
              heading={item.heading}
              description={`${item.date} · ${item.place}`}
              icon={item.cancelled ? IconCalendarX : IconCalendarEvent}
              footer={
                item.cancelled ? (
                  <Badge color="neutral">Cancelada</Badge>
                ) : (
                  <Button variant="error" iconStart={IconCalendarX} onClick={() => setToCancel(item)}>
                    Cancelar cita
                  </Button>
                )
              }
            />
          </li>
        ))}
      </ul>

      <Dialog
        open={toCancel !== null}
        onClose={() => setToCancel(null)}
        heading="¿Cancelar esta cita?"
        description={toCancel ? `${toCancel.heading}, ${toCancel.date}. No se puede deshacer.` : undefined}
        footer={
          <>
            <Button variant="secondary" onClick={() => setToCancel(null)}>
              Mantener cita
            </Button>
            <Button variant="error" onClick={confirmCancel}>
              Cancelar cita
            </Button>
          </>
        }
      />
    </main>
  )
}
