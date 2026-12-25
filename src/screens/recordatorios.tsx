import { useState } from 'react'
import { IconMoon, IconSun } from '@tabler/icons-react'
import type { TablerIcon } from '@tabler/icons-react'
import { Card, Switch } from '@/components'

// Pantalla de recordatorios de la medicación: la usuaria activa o desactiva cada uno.
// Switch aplica el cambio al momento, sin botón de guardar (contracts/switch.json).
// Los recordatorios se agrupan por momento del día, cada grupo en una Card con su heading.

export const titulo = 'Recordatorios'

interface Reminder {
  id: string
  /** Texto del interruptor: qué se recuerda y a qué hora. */
  label: string
}

interface ReminderGroup {
  id: string
  heading: string
  description: string
  icon: TablerIcon
  reminders: Reminder[]
}

const groups: ReminderGroup[] = [
  {
    id: 'morning',
    heading: 'Por la mañana',
    description: 'Con el desayuno.',
    icon: IconSun,
    reminders: [
      { id: 'vitamin-d', label: 'Vitamina D a las 9:00' },
      { id: 'calcium', label: 'Calcio a las 9:00' },
    ],
  },
  {
    id: 'night',
    heading: 'Por la noche',
    description: 'Antes de dormir.',
    icon: IconMoon,
    reminders: [
      { id: 'magnesium', label: 'Magnesio a las 22:00' },
      { id: 'omega-3', label: 'Omega 3 a las 22:00' },
    ],
  },
]

const initialState: Record<string, boolean> = {
  'vitamin-d': true,
  calcium: true,
  magnesium: false,
  'omega-3': true,
}

export default function MedicationReminders() {
  const [active, setActive] = useState(initialState)

  const total = Object.keys(active).length
  const activeCount = Object.values(active).filter(Boolean).length

  return (
    <main className="mx-auto flex w-full max-w-size-container-md flex-col gap-space-xl p-space-lg">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading">Recordatorios de la medicación</h1>
        <p className="text-body text-text-neutral-subtle">
          Te avisamos a la hora de cada toma. Los cambios se guardan al momento.
        </p>
        <p className="text-body text-text-neutral-subtle">
          {activeCount} de {total} recordatorios activos
        </p>
      </header>

      {groups.map((group) => (
        <Card
          key={group.id}
          heading={group.heading}
          headingLevel={2}
          description={group.description}
          icon={group.icon}
        >
          <ul className="flex flex-col gap-space-md">
            {group.reminders.map((reminder) => (
              <li key={reminder.id}>
                <Switch
                  label={reminder.label}
                  checked={active[reminder.id]}
                  onChange={(event) => setActive((current) => ({ ...current, [reminder.id]: event.target.checked }))}
                />
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </main>
  )
}
