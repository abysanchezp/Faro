// Se carga antes de cada archivo de pruebas (vitest.config.ts).
// Añade comprobaciones como toHaveAttribute o toBeDisabled, y limpia la página después de cada prueba.
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
