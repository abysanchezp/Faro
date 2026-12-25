import { IconMoon, IconSun } from '@tabler/icons-react'
import { useState } from 'react'
import { Card, Switch } from '@/components'

// Pantalla de los recordatorios de la medicación de faro-training, hecha solo con
// componentes de Faro. La usuaria activa o desactiva cada recordatorio con su Switch:
// el cambio se aplica al momento, sin botón de guardar (contracts/switch.json).
// Los medicamentos son de ejemplo: todavía no se guardan en ningún servidor.

export const titulo = 'Recordatorios'

interface Reminder {
  id: string
  /** Texto del Switch: nombra lo que se recuerda, de dos a cinco palabras. */
  label: string
  enabled: boolean
}

interface ReminderGroup {
  id: string
  heading: string
  description: string
  icon: typeof IconSun
  reminders: Reminder[]
}

const initialGroups: ReminderGroup[] = [
  {
    id: 'morning',
    heading: 'Por la mañana',
    description: 'Te avisamos a las 9:00, con el desayuno.',
    icon: IconSun,
    reminders: [
      { id: 'vitamin-d', label: 'Vitamina D', enabled: true },
      { id: 'calcium', label: 'Calcio', enabled: true },
      { id: 'omega-3', label: 'Omega 3', enabled: false },
    ],
  },
  {
    id: 'night',
    heading: 'Por la noche',
    description: 'Te avisamos a las 22:00, antes de dormir.',
    icon: IconMoon,
    reminders: [
      { id: 'magnesium', label: 'Magnesio', enabled: true },
      { id: 'melatonin', label: 'Melatonina', enabled: false },
    ],
  },
]

export default function Reminders() {
  const [groups, setGroups] = useState(initialGroups)

  const toggle = (groupId: string, reminderId: string, enabled: boolean) => {
    setGroups((current) =>
      current.map((group) =>
        group.id !== groupId
          ? group
          : {
              ...group,
              reminders: group.reminders.map((reminder) => (reminder.id === reminderId ? { ...reminder, enabled } : reminder)),
            },
      ),
    )
  }

  const all = groups.flatMap((group) => group.reminders)
  const active = all.filter((reminder) => reminder.enabled).length

  return (
    <main className="flex flex-col gap-space-xl p-space-lg">
      <header className="flex flex-col gap-space-xs">
        <h1 className="text-heading text-text-neutral">Recordatorios de la medicación</h1>
        <p className="text-body text-text-neutral-subtle">
          Activa los que quieras recibir. Tienes {active} de {all.length} activados.
        </p>
      </header>

      {groups.map((group) => (
        <Card key={group.id} heading={group.heading} headingLevel={2} description={group.description} icon={group.icon}>
          <ul className="flex flex-col gap-space-md">
            {group.reminders.map((reminder) => (
              <li key={reminder.id}>
                <Switch
                  label={reminder.label}
                  checked={reminder.enabled}
                  onChange={(event) => toggle(group.id, reminder.id, event.target.checked)}
                />
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </main>
  )
}
