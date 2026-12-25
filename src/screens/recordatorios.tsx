import { IconBell, IconBellOff, IconPill } from '@tabler/icons-react'
import { useState } from 'react'
import { Badge, Card, Switch } from '../components'

// Pantalla de recordatorios de la medicación de faro-training.
// La usuaria activa o desactiva cada recordatorio con un interruptor.
// Los datos son de ejemplo: todavía no se guardan en ningún sitio.

export const titulo = 'Recordatorios'

interface Recordatorio {
  id: string
  medicamento: string
  dosis: string
  horario: string
  activo: boolean
}

const iniciales: Recordatorio[] = [
  { id: 'hierro', medicamento: 'Hierro', dosis: '1 comprimido en ayunas', horario: 'Todos los días · 8:00', activo: true },
  { id: 'vitamina-d', medicamento: 'Vitamina D', dosis: '1 cápsula con el desayuno', horario: 'Todos los días · 9:00', activo: true },
  { id: 'calcio', medicamento: 'Calcio', dosis: '1 comprimido con la comida', horario: 'Todos los días · 14:00', activo: false },
  { id: 'magnesio', medicamento: 'Magnesio', dosis: '1 sobre disuelto en agua', horario: 'Todos los días · 22:00', activo: true },
  { id: 'omega-3', medicamento: 'Omega 3', dosis: '2 perlas con la cena', horario: 'Lunes, miércoles y viernes · 21:00', activo: false },
]

function Recordatorios() {
  const [recordatorios, setRecordatorios] = useState(iniciales)

  function cambiar(id: string, activo: boolean) {
    setRecordatorios((anteriores) =>
      anteriores.map((recordatorio) => (recordatorio.id === id ? { ...recordatorio, activo } : recordatorio)),
    )
  }

  const activos = recordatorios.filter((recordatorio) => recordatorio.activo).length

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold">Recordatorios de medicación</h1>
        <p className="text-base text-gray-600">
          Elige de qué medicamentos y suplementos quieres que te avisemos.
        </p>
        <p aria-live="polite">
          <Badge color={activos > 0 ? 'teal' : 'gray'} icon={activos > 0 ? IconBell : IconBellOff}>
            {activos} de {recordatorios.length} activos
          </Badge>
        </p>
      </header>

      <ul className="flex flex-col gap-3" aria-label="Recordatorios">
        {recordatorios.map((recordatorio) => (
          <li key={recordatorio.id}>
            <Card variant="outlined">
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className={[
                    'flex size-11 shrink-0 items-center justify-center rounded-xl',
                    recordatorio.activo ? 'bg-teal-100 text-teal-800' : 'bg-gray-200 text-gray-600',
                  ].join(' ')}
                >
                  <IconPill size={24} stroke={1.75} />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <h2 className="text-lg font-semibold">{recordatorio.medicamento}</h2>
                  <p className="text-sm text-gray-700">{recordatorio.dosis}</p>
                  <p className="text-sm text-gray-600">{recordatorio.horario}</p>
                </div>
                <Switch
                  hideLabel
                  label={`Recordatorio de ${recordatorio.medicamento}`}
                  checked={recordatorio.activo}
                  onChange={(evento) => cambiar(recordatorio.id, evento.target.checked)}
                />
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Recordatorios
