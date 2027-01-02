import { IconPill } from '@tabler/icons-react'
import { useState, type ChangeEvent } from 'react'
import { Card, Heading, Switch, Text } from '@/components'

// Pantalla de los recordatorios de la medicación de faro-training: un interruptor (Switch)
// por recordatorio, que se activa o se desactiva al momento, sin botón de guardar.
// Los recordatorios son de ejemplo: todavía no se guardan en ningún servidor.

export const title = 'Recordatorios'

interface Reminder {
  id: string
  /** Texto del interruptor: nombra lo que se activa (contrato de Switch, máximo 40 caracteres). */
  label: string
  enabled: boolean
}

const initialReminders: Reminder[] = [
  { id: 'vitamin-d', label: 'Vitamina D a las 9:00', enabled: true },
  { id: 'calcium', label: 'Calcio a las 14:00', enabled: true },
  { id: 'omega-3', label: 'Omega 3 a las 14:00', enabled: false },
  { id: 'magnesium', label: 'Magnesio a las 22:00', enabled: false },
]

export default function MedicationRemindersScreen() {
  const [reminders, setReminders] = useState(initialReminders)

  const handleChange = (id: string) => (event: ChangeEvent<HTMLInputElement>) => {
    const { checked } = event.target
    setReminders((current) => current.map((reminder) => (reminder.id === id ? { ...reminder, enabled: checked } : reminder)))
  }

  const enabledCount = reminders.filter((reminder) => reminder.enabled).length

  return (
    <main className="mx-auto flex w-full max-w-size-container-sm flex-col gap-space-xl p-space-lg">
      <div className="flex flex-col gap-space-xs">
        <Heading level={1}>Recordatorios de la medicación</Heading>
        <Text variant="secondary">Elige de qué tomas quieres recibir un aviso. El cambio se guarda al momento.</Text>
      </div>

      <Card
        icon={IconPill}
        heading="Tomas de cada día"
        headingLevel={2}
        description={`${enabledCount} de ${reminders.length} recordatorios activados`}
      >
        <ul className="flex flex-col gap-space-md">
          {reminders.map((reminder) => (
            <li key={reminder.id}>
              <Switch label={reminder.label} checked={reminder.enabled} onChange={handleChange(reminder.id)} />
            </li>
          ))}
        </ul>
      </Card>
    </main>
  )
}
