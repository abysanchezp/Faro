import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Profile from './perfil'

describe('Editar perfil', () => {
  it('no enseña ningún error al abrirse', () => {
    render(<Profile />)
    expect(screen.getByLabelText('Correo')).not.toHaveAttribute('aria-invalid')
    expect(screen.queryByRole('alert')).toBeNull()
  })

  it.each(['marta.correo.com', 'marta@correo', 'marta @correo.com', ''])('rechaza «%s» al salir del campo', async (value) => {
    const user = userEvent.setup()
    render(<Profile />)
    const email = screen.getByLabelText('Correo')
    await user.clear(email)
    if (value) await user.type(email, value)
    await user.tab()
    expect(email).toHaveAttribute('aria-invalid', 'true')
  })

  it('acepta un correo con espacios alrededor', async () => {
    const user = userEvent.setup()
    render(<Profile />)
    const email = screen.getByLabelText('Correo')
    await user.clear(email)
    await user.type(email, '  marta@correo.com  ')
    await user.tab()
    expect(email).not.toHaveAttribute('aria-invalid')
  })

  it('enseña el error al salir del campo con un correo no válido', async () => {
    const user = userEvent.setup()
    render(<Profile />)
    const email = screen.getByLabelText('Correo')
    await user.clear(email)
    await user.type(email, 'marta')
    // Mientras se escribe, todavía no aparece.
    expect(screen.queryByRole('alert')).toBeNull()
    await user.tab()
    expect(email).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('alert')).toHaveTextContent('Escribe un correo con @, como nombre@correo.com.')
  })

  it('al enviar con un correo no válido, enseña el error, lleva el foco al correo y no guarda', async () => {
    const user = userEvent.setup()
    render(<Profile />)
    const email = screen.getByLabelText('Correo')
    await user.clear(email)
    await user.type(email, 'marta@correo{Enter}')
    expect(email).toHaveFocus()
    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.queryByRole('status')).toBeNull()
  })

  it('quita el error en cuanto el correo es válido y guarda', async () => {
    const user = userEvent.setup()
    render(<Profile />)
    const email = screen.getByLabelText('Correo')
    await user.clear(email)
    await user.type(email, 'marta@correo')
    await user.tab()
    expect(screen.getByRole('alert')).toBeInTheDocument()
    await user.type(email, '.com')
    expect(email).not.toHaveAttribute('aria-invalid')
    expect(screen.queryByRole('alert')).toBeNull()
    await user.click(screen.getByRole('button', { name: 'Guardar cambios' }))
    expect(screen.getByRole('status')).toHaveTextContent('Perfil guardado')
  })

  it('cierra el aviso de guardado con su botón', async () => {
    const user = userEvent.setup()
    render(<Profile />)
    await user.click(screen.getByRole('button', { name: 'Guardar cambios' }))
    await user.click(screen.getByRole('button', { name: 'Cerrar aviso' }))
    expect(screen.queryByRole('status')).toBeNull()
  })
})
