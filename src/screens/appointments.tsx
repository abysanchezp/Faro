import { IconCalendarX, IconStethoscope, IconSalad } from '@tabler/icons-react'
import { useEffect, useId, useRef, useState } from 'react'
import { Badge, Button, Card, Dialog, Heading, Text, Toast } from '@/components'

export const title = 'Citas'

interface Appointment {
  id: string
  heading: string
  description: string
  icon: typeof IconStethoscope
}

const initialAppointments: Appointment[] = [
  { id: 'gynecology', heading: 'Revisión ginecológica', description: 'Martes 12 de enero · 10:30', icon: IconStethoscope },
  { id: 'nutrition', heading: 'Consulta de nutrición', description: 'Jueves 21 de enero · 17:00', icon: IconSalad },
]

/**
 * Pantalla de citas: la lista de citas pendientes y, en cada una, un botón para cancelarla.
 * Cancelar pide confirmación en un Dialog y, al confirmar, un Toast cuenta el resultado.
 */
export default function AppointmentsScreen() {
  const [appointments, setAppointments] = useState(initialAppointments)
  // La cita que se está a punto de cancelar: abre el diálogo de confirmación.
  const [pending, setPending] = useState<Appointment | null>(null)
  // true mientras se muestra el aviso de la última cita cancelada.
  const [showToast, setShowToast] = useState(false)
  // Cuántas citas se han cancelado: cada vez que sube, el foco vuelve al título.
  const [cancelledCount, setCancelledCount] = useState(0)
  const confirmedRef = useRef(false)
  const headingId = useId()

  // Al cancelar una cita, su botón desaparece con ella: el foco pasa al título de la pantalla
  // para que quien usa el teclado o un lector de pantalla no se quede sin sitio.
  useEffect(() => {
    if (cancelledCount > 0) document.getElementById(headingId)?.focus()
  }, [cancelledCount, headingId])

  const handleClose = () => {
    if (confirmedRef.current && pending) {
      setAppointments((current) => current.filter((appointment) => appointment.id !== pending.id))
      setShowToast(true)
      setCancelledCount((count) => count + 1)
    }
    confirmedRef.current = false
    setPending(null)
  }

  const confirmCancel = () => {
    confirmedRef.current = true
    handleClose()
  }

  return (
    <main className="mx-auto flex w-full max-w-size-container-md flex-col gap-space-xl p-space-xl">
      <div className="flex flex-col gap-space-xs">
        <Heading level={1} id={headingId} tabIndex={-1}>
          Tus citas
        </Heading>
        <Text variant="secondary">Puedes cancelar una cita hasta 24 horas antes.</Text>
      </div>

      {showToast && (
        <Toast color="success" heading="Cita cancelada" onClose={() => setShowToast(false)}>
          Ya no aparece en tu lista de citas.
        </Toast>
      )}

      {appointments.length > 0 ? (
        <ul className="flex flex-col gap-space-md" aria-label="Citas pendientes">
          {appointments.map((appointment) => (
            <li key={appointment.id}>
              <Card
                heading={appointment.heading}
                headingLevel={2}
                description={appointment.description}
                icon={appointment.icon}
                footer={
                  <Button variant="error" iconStart={IconCalendarX} onClick={() => setPending(appointment)}>
                    Cancelar cita
                  </Button>
                }
              >
                <Badge color="success">Confirmada</Badge>
              </Card>
            </li>
          ))}
        </ul>
      ) : (
        <Text>No tienes citas pendientes.</Text>
      )}

      <Dialog
        open={pending !== null}
        onClose={handleClose}
        heading="¿Cancelar esta cita?"
        description={pending ? `${pending.heading}, ${pending.description.toLowerCase()}. Perderás tu hueco y tendrás que pedir una cita nueva.` : undefined}
        footer={
          <>
            <Button variant="secondary" onClick={handleClose}>
              Mantener la cita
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
