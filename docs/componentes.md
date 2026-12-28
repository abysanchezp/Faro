# Estado de los componentes

> Archivo generado por `scripts/checks.mjs`. No lo edites a mano: ejecuta `npm run checks`. El estado se calcula con los criterios de [docs/adr/004-estado-de-componentes.md](adr/004-estado-de-componentes.md).

Storybook lo enseña en la página **Status**, y con más detalle en **Datos/Estado de componentes**.

| Componente | Estado | 1. Contrato | 2. Historias y pruebas | 3. Solo tokens | 4. Accesibilidad | 5. Evals | Figma |
|---|---|---|---|---|---|---|---|
| Badge | `beta` | ✅ | ✅ | ✅ | ✅ | — | ❌ |
| Button | `draft` | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ |
| Card | `beta` | ✅ | ✅ | ✅ | ✅ | — | ❌ |
| Dialog | `draft` | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ |
| FieldMessage | `draft` | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ |
| Input | `draft` | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ |
| Switch | `stable` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Textarea | `stable` | ✅ | ✅ | ✅ | ✅ | — | ✅ |
| Toast | `draft` | ✅ | ✅ | ✅ | ✅ | ❌ | ✅ |

## Qué significa cada estado

- **`draft`:** existe, pero falla algún criterio.
- **`beta`:** cumple los cinco criterios.
- **`stable`:** está en `beta` y, además, en Figma y al día con el código. Si el código o el contrato cambian y Figma no, vuelve a `beta`.
- **`deprecated`:** una persona ha decidido que ya no se usa en nada nuevo. Es el único estado que se pone a mano, en el contrato.

## Qué significa cada columna

1. **Contrato:** tiene `contracts/<nombre>.json`, que cumple `contracts/contract.schema.json`; sus props, sus valores por defecto y sus tokens coinciden con el código, y sus nombres salen de `docs/prop-map.md` (checks `contracts` y `prop-map`).
2. **Historias y pruebas:** sus historias enseñan cada valor de cada variante, tamaño o color y cada estado del contrato, e incluyen la historia `Teclado`; su prueba de lógica comprueba cada prop y cada estado, y pasa.
3. **Solo tokens:** ninguna clase ni valor escrito a mano; todo sale de sus tokens de componente (check `raw-values`).
4. **Accesibilidad:** sus colores pasan `npm run contrast`, y todas sus historias pasan en Storybook, con la historia `Teclado` y sin fallos del complemento de accesibilidad (check `accessibility`).
5. **Evals:** los evals de `evals/prompts/` que citan su contrato aciertan en su última pasada revisada. Un guion (—) quiere decir que ningún eval lo usa, así que no cuenta.

**Figma:** está en `figma/components.json`, sus propiedades coinciden con `docs/figma-map.md` y se pasó a Figma después del último cambio de su código y de su contrato (check `drift`).

## Qué falta

### Badge

- Figma: src/components/Badge.tsx ha cambiado (2026-12-28) después de pasarlo a Figma (2026-12-18): vuelve a pasarlo con la skill components-to-figma.

### Button

- 5. Los evals que lo usan aciertan: el eval 02-perfil acierta 1 de 5 intentos (bloque after).
- 5. Los evals que lo usan aciertan: el eval 03-cancelar-cita acierta 2 de 5 intentos (bloque after).
- Figma: src/components/Button.tsx ha cambiado (2026-12-28) después de pasarlo a Figma (2026-12-17): vuelve a pasarlo con la skill components-to-figma.

### Card

- Figma: src/components/Card.tsx ha cambiado (2026-12-28) después de pasarlo a Figma (2026-12-25): vuelve a pasarlo con la skill components-to-figma.

### Dialog

- 5. Los evals que lo usan aciertan: el eval 03-cancelar-cita acierta 2 de 5 intentos (bloque after).

### FieldMessage

- 5. Los evals que lo usan aciertan: el eval 02-perfil acierta 1 de 5 intentos (bloque after).

### Input

- 5. Los evals que lo usan aciertan: el eval 02-perfil acierta 1 de 5 intentos (bloque after).
- Figma: src/components/Input.tsx ha cambiado (2026-12-28) después de pasarlo a Figma (2026-12-21): vuelve a pasarlo con la skill components-to-figma.

### Toast

- 5. Los evals que lo usan aciertan: el eval 02-perfil acierta 1 de 5 intentos (bloque after).
