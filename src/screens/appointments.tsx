import { IconCalendarEvent, IconX } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Button, Card, Dialog, Heading, Text, Toast } from '@/components'

// Pantalla de citas: la próxima cita, con un botón para cancelarla.
// Cancelar una cita no tiene vuelta atrás, así que el botón usa la variante error de Button
// (el rojo de Faro) y pide confirmarlo en un Dialog. Después, un Toast cuenta el resultado.

export const title = 'Citas'

export default function AppointmentsScreen() {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const [isCancelled, setIsCancelled] = useState(false)
  const [isToastVisible, setIsToastVisible] = useState(false)

  const cancelAppointment = () => {
    setIsConfirmOpen(false)
    setIsCancelled(true)
    setIsToastVisible(true)
  }

  return (
    <main className="mx-auto flex w-full max-w-size-container-sm flex-col gap-space-lg p-space-lg">
      <Heading level={1}>Citas</Heading>

      <Card
        heading="Revisión con tu nutricionista"
        headingLevel={2}
        description="Martes 12 de enero · 10:30"
        icon={IconCalendarEvent}
        footer={
          isCancelled ? undefined : (
            <Button variant="error" iconStart={IconX} onClick={() => setIsConfirmOpen(true)}>
              Cancelar cita
            </Button>
          )
        }
      >
        <div className="flex flex-col gap-space-sm">
          {isCancelled ? <Badge color="neutral">Cancelada</Badge> : <Badge color="success">Confirmada</Badge>}
          <Text variant="secondary">Consulta online de 30 minutos para repasar tu plan de comidas.</Text>
        </div>
      </Card>

      {isToastVisible && (
        <Toast color="success" heading="Cita cancelada" onClose={() => setIsToastVisible(false)}>
          Puedes pedir otra cuando quieras.
        </Toast>
      )}

      <Dialog
        open={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        heading="¿Cancelar esta cita?"
        description="Perderás tu hueco del martes 12 de enero a las 10:30."
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsConfirmOpen(false)}>
              Mantener cita
            </Button>
            <Button variant="error" onClick={cancelAppointment}>
              Cancelar cita
            </Button>
          </>
        }
      />
    </main>
  )
}
