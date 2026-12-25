import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Reminders from './recordatorios'

// Las tomas de ejemplo de la pantalla, con su valor de partida.
const initialReminders = [
  { label: 'Vitamina D a las 9:00', checked: true },
  { label: 'Calcio a las 14:00', checked: true },
  { label: 'Omega 3 a las 14:00', checked: false },
  { label: 'Magnesio a las 22:00', checked: true },
]

describe('Pantalla de recordatorios', () => {
  it('tiene un solo h1 y la tarjeta con un h2', () => {
    render(<Reminders />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 2, name: 'Tus tomas de cada día' })).toBeInTheDocument()
  })

  it('enseña un interruptor por toma, con su valor de partida', () => {
    render(<Reminders />)
    expect(screen.getAllByRole('switch')).toHaveLength(initialReminders.length)
    for (const reminder of initialReminders) {
      const control = screen.getByRole('switch', { name: reminder.label })
      if (reminder.checked) expect(control).toBeChecked()
      else expect(control).not.toBeChecked()
    }
  })

  it('cambia solo el recordatorio que se pulsa', async () => {
    render(<Reminders />)
    const [first, second] = initialReminders
    await userEvent.click(screen.getByRole('switch', { name: first.label }))
    expect(screen.getByRole('switch', { name: first.label })).not.toBeChecked()
    expect(screen.getByRole('switch', { name: second.label })).toBeChecked()

    await userEvent.click(screen.getByText(first.label))
    expect(screen.getByRole('switch', { name: first.label })).toBeChecked()
  })
})
