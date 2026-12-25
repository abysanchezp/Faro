import { IconBellOff, IconPill } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Card, Switch } from '../components'

// Pantalla de recordatorios de la medicación de faro-training. La usuaria
// enciende o apaga cada recordatorio con un interruptor (Switch).
// Los medicamentos son de ejemplo: todavía no hay datos de verdad conectados.

export const titulo = 'Recordatorios'

interface Reminder {
  id: string
  name: string
  dose: string
  time: string
  enabled: boolean
}

const initialReminders: Reminder[] = [
  { id: 'vitamina-d', name: 'Vitamina D', dose: '1 cápsula', time: '09:00', enabled: true },
  { id: 'hierro', name: 'Hierro', dose: '1 comprimido, con zumo de naranja', time: '13:30', enabled: true },
  { id: 'calcio', name: 'Calcio', dose: '1 comprimido', time: '14:00', enabled: false },
  { id: 'magnesio', name: 'Magnesio', dose: '1 sobre disuelto en agua', time: '21:30', enabled: true },
  { id: 'omega-3', name: 'Omega 3', dose: '2 cápsulas', time: '21:30', enabled: false },
]

function Recordatorios() {
  const [reminders, setReminders] = useState(initialReminders)
  const enabledCount = reminders.filter((reminder) => reminder.enabled).length

  function toggle(id: string, enabled: boolean) {
    setReminders((previous) =>
      previous.map((reminder) => (reminder.id === id ? { ...reminder, enabled } : reminder)),
    )
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-6">
      <Card
        variant="filled"
        icon={IconPill}
        title="Recordatorios de la medicación"
        description="Elige de qué tomas quieres recibir un aviso. Puedes cambiarlo cuando quieras."
        footer={
          <Badge color={enabledCount > 0 ? 'green' : 'gray'} icon={enabledCount > 0 ? undefined : IconBellOff}>
            <span aria-live="polite">
              {enabledCount} de {reminders.length} activos
            </span>
          </Badge>
        }
      />

      <Card title="Tus tomas" description="Ordenadas por hora">
        <ul className="flex flex-col divide-y divide-gray-200">
          {reminders.map((reminder) => (
            <li key={reminder.id} className="py-4 first:pt-0 last:pb-0">
              <Switch
                label={`${reminder.time} · ${reminder.name}`}
                description={reminder.dose}
                checked={reminder.enabled}
                onChange={(enabled) => toggle(reminder.id, enabled)}
              />
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}

export default Recordatorios
