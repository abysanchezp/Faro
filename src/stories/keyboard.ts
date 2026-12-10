import { expect, userEvent } from 'storybook/test'

// Ayudas para las pruebas de teclado de las historias (regla 2 de docs/accesibilidad.md).
// Cada elemento al que llega el foco también se mide (regla 5, zona táctil mínima).

/** Tamaño mínimo de lo que se pulsa, en píxeles (WCAG 2.2, pauta 2.5.8). */
export const MIN_TARGET_SIZE = 24

/** Comprueba que el elemento mide al menos 24 × 24 px. */
export async function expectMinTargetSize(element: Element) {
  const { width, height } = element.getBoundingClientRect()
  await expect(width).toBeGreaterThanOrEqual(MIN_TARGET_SIZE)
  await expect(height).toBeGreaterThanOrEqual(MIN_TARGET_SIZE)
}

/**
 * Comprueba que el elemento tiene el foco y que el foco se ve con el anillo doble:
 * el anillo de color (outline de 2px o más) y el anillo blanco por fuera (box-shadow).
 */
export async function expectFocusVisible(element: Element) {
  await expect(document.activeElement).toBe(element)
  await expect(element.matches(':focus-visible')).toBe(true)
  // El anillo lo pinta el propio elemento o la caja que lo envuelve (como en Input, con focus-within).
  const ring = [element, element.parentElement].find(
    (candidate) => candidate && getComputedStyle(candidate).outlineStyle !== 'none',
  )
  await expect(ring).toBeDefined()
  const style = getComputedStyle(ring as Element)
  await expect(style.outlineStyle).not.toBe('none')
  await expect(parseFloat(style.outlineWidth)).toBeGreaterThanOrEqual(2)
  await expect(style.boxShadow).toMatch(/oklch\(1 0 0\)|rgb\(255, 255, 255\)/)
}

/** Pulsa Tab y comprueba que el foco llega, visible, al elemento indicado, y que este mide al menos 24 × 24 px. */
export async function tabTo(element: Element) {
  await userEvent.tab()
  await expectFocusVisible(element)
  await expectMinTargetSize(element)
}

/** Pulsa Tab y comprueba que el foco sale de la historia: no queda nada más que se pueda usar. */
export async function tabOut() {
  await userEvent.tab()
  await expect(document.activeElement).toBe(document.body)
}
