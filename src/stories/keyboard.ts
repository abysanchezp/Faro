import { expect, userEvent } from 'storybook/test'

// Ayudas para las pruebas de teclado de las historias (regla 2 de docs/accesibilidad.md).

/**
 * Comprueba que el elemento tiene el foco y que el foco se ve con el anillo doble:
 * el anillo de color (outline de 2px o más) y el anillo blanco por fuera (box-shadow).
 */
export async function expectFocusVisible(element: Element) {
  await expect(document.activeElement).toBe(element)
  await expect(element.matches(':focus-visible')).toBe(true)
  const style = getComputedStyle(element)
  await expect(style.outlineStyle).not.toBe('none')
  await expect(parseFloat(style.outlineWidth)).toBeGreaterThanOrEqual(2)
  await expect(style.boxShadow).toMatch(/oklch\(1 0 0\)|rgb\(255, 255, 255\)/)
}

/** Pulsa Tab y comprueba que el foco llega, visible, al elemento indicado. */
export async function tabTo(element: Element) {
  await userEvent.tab()
  await expectFocusVisible(element)
}

/** Pulsa Tab y comprueba que el foco sale de la historia: no queda nada más que se pueda usar. */
export async function tabOut() {
  await userEvent.tab()
  await expect(document.activeElement).toBe(document.body)
}
