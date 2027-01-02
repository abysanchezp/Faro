import { useState } from 'react'
import { IconPill } from '@tabler/icons-react'
import { Card, Heading, Switch, Text } from '@/components'

// Pantalla de recordatorios de la medicación: la usuaria activa o desactiva cada recordatorio.
// Cada recordatorio es un Switch, porque el cambio se aplica al momento, sin botón de guardar
// (contrato de Switch). Los recordatorios van agrupados en una Card, uno debajo de otro.

export const title = 'Recordatorios'

interface Reminder {
  id: string
  /** Texto del interruptor: qué medicación y a qué hora. Corto, sin «Activar» delante. */
  label: string
  checked: boolean
}

const initialReminders: Reminder[] = [
  { id: 'vitamin-d', label: 'Vitamina D, a las 9:00', checked: true },
  { id: 'calcium', label: 'Calcio, a las 14:00', checked: true },
  { id: 'magnesium', label: 'Magnesio, a las 21:00', checked: false },
  { id: 'omega-3', label: 'Omega 3, a las 21:00', checked: false },
]

export default function MedicationRemindersScreen() {
  const [reminders, setReminders] = useState(initialReminders)

  const toggle = (id: string, checked: boolean) =>
    setReminders((current) => current.map((reminder) => (reminder.id === id ? { ...reminder, checked } : reminder)))

  const activeCount = reminders.filter((reminder) => reminder.checked).length

  return (
    <main className="mx-auto flex max-w-size-container-md flex-col gap-space-lg p-space-lg">
      <div className="flex flex-col gap-space-xs">
        <Heading level={1}>Recordatorios de la medicación</Heading>
        <Text variant="secondary">Te avisaremos a la hora de cada toma que tengas activada.</Text>
      </div>

      <Card
        heading="Tus tomas de hoy"
        headingLevel={2}
        icon={IconPill}
        description={`${activeCount} de ${reminders.length} recordatorios activados`}
      >
        <ul className="flex flex-col items-start gap-space-md">
          {reminders.map((reminder) => (
            <li key={reminder.id}>
              <Switch
                label={reminder.label}
                checked={reminder.checked}
                onChange={(event) => toggle(reminder.id, event.target.checked)}
              />
            </li>
          ))}
        </ul>
      </Card>
    </main>
  )
}
