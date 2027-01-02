import { useState } from 'react'
import { Card, Heading, Switch, Text } from '@/components'

// Pantalla de los recordatorios de la medicación: la usuaria activa o desactiva cada uno.
// El cambio se aplica al momento, sin botón de guardar, como pide el contrato de Switch.
// Los recordatorios se agrupan por momento del día, cada grupo en su Card (contracts/switch.json,
// combinación con Card), y dentro, uno debajo de otro con el mismo hueco.

export const title = 'Recordatorios'

interface Reminder {
  id: string
  /** Texto del interruptor: nombra lo que se activa (máximo 40 letras, sin «Activar»). */
  label: string
  enabled: boolean
}

interface ReminderGroup {
  id: string
  heading: string
  description: string
  reminders: Reminder[]
}

// Datos de ejemplo. En la app vendrían del servidor.
const initialGroups: ReminderGroup[] = [
  {
    id: 'morning',
    heading: 'Por la mañana',
    description: 'Con el desayuno',
    reminders: [
      { id: 'vitamin-d', label: 'Vitamina D a las 9:00', enabled: true },
      { id: 'calcium', label: 'Calcio a las 9:00', enabled: true },
    ],
  },
  {
    id: 'afternoon',
    heading: 'A mediodía',
    description: 'Con la comida',
    reminders: [{ id: 'omega-3', label: 'Omega 3 a las 14:00', enabled: false }],
  },
  {
    id: 'night',
    heading: 'Por la noche',
    description: 'Antes de dormir',
    reminders: [{ id: 'magnesium', label: 'Magnesio a las 22:30', enabled: true }],
  },
]

export default function MedicationRemindersScreen() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(initialGroups.flatMap((group) => group.reminders.map((reminder) => [reminder.id, reminder.enabled]))),
  )

  const toggle = (id: string, checked: boolean) => setEnabled((current) => ({ ...current, [id]: checked }))

  return (
    <main className="mx-auto flex w-full max-w-size-container-sm flex-col gap-space-xl px-space-md py-space-xl">
      <div className="flex flex-col gap-space-xs">
        <Heading level={1}>Recordatorios</Heading>
        <Text variant="secondary">
          Elige de qué tomas quieres que te avisemos. Cada cambio se guarda al momento.
        </Text>
      </div>

      {initialGroups.map((group) => (
        <Card key={group.id} heading={group.heading} headingLevel={2} description={group.description}>
          <ul className="flex flex-col gap-space-md">
            {group.reminders.map((reminder) => (
              <li key={reminder.id}>
                <Switch
                  label={reminder.label}
                  checked={enabled[reminder.id]}
                  onChange={(event) => toggle(reminder.id, event.target.checked)}
                />
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </main>
  )
}
