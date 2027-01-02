# Resultados

Cuántas veces acierta Claude con Faro, sin las reglas del design system (`before`, rama `antes`) y con ellas (`after`, `main`). Cómo se pasan los intentos está en el [README](README.md), y los datos de cada intento, en [resultados.json](resultados.json).

**Solo cuentan los intentos revisados por una persona** (`humanReviewed: true`). Se han pasado y revisado los cuatro encargos: el 03-cancelar-cita el 22/12/2026 y los demás el 25/12/2026. El 28/12/2026 se volvieron a pasar el 02-perfil y el 03-cancelar-cita en el bloque `after` (intentos 6 a 10), después de arreglar lo que fallaba en las PR #87, #88 y #89. El 31/12/2026 se pasó una tercera vez el 03-cancelar-cita (intentos 11 a 15), después de las PR #93 y #94. El 02/01/2027 se volvieron a pasar el 01-recordatorios (intentos 6 a 10), el 02-perfil (11 a 15) y el 03-cancelar-cita (16 a 20), con los checklists que piden `Heading` y `Text` (PR #95 a #100).

**Si un encargo se vuelve a pasar, cuenta su última pasada.** La tabla «Por encargo» enseña todas las pasadas para poder compararlas; la de «Puntos del checklist que más fallan», la página Datos/Evals de Storybook y el estado de los componentes ([ADR-004](../docs/adr/004-estado-de-componentes.md)) solo usan la última.

**Las clases de texto con tokens cuentan como buenas.** El 25/12/2026, la persona que revisa decidió dar por buenas las clases de texto con tokens (`text-heading`, `text-body`, `text-text-*`) en el `<h1>` y los `<p>` de una pantalla, porque `docs/accesibilidad.md` las pide y el principio 2 del [ADR-001](../docs/adr/001-alcance.md) las prohíbe. Los correctores las habían contado como fallo. Afecta al punto 5 del 01-recordatorios y al punto 6 del 03-cancelar-cita, y se explica en las `notes` de cada intento. El 28/12/2026 decidió también dar por buenos los nombres de archivo `perfil.tsx` y `citas.tsx`, y una segunda función que solo dibuja la pantalla. Lo de las clases de texto lo resolverán los componentes `Heading` y `Text`, que están en camino (PR #95). Desde la tercera pasada (31/12/2026), un nombre de archivo o de función en español en una pantalla vuelve a ser un fallo, porque el error típico 6 de `AGENTS.md` lo dice desde la PR #93. **Desde el 02/01/2027, las clases de texto vuelven a ser un fallo:** ya existen `Heading` y `Text` (PR #95 y #97), y la regla 4 de `docs/accesibilidad.md` y el check `raw-values` las rechazan en las pantallas (PR #98). Los checklists del 01, el 02 y el 03 lo dicen. Los intentos que ya están revisados no cambian: se corrigieron con la regla de su día. **También desde el 02/01/2027, un `Text` dentro de una `Card` es un fallo** del punto 6 del 03-cancelar-cita: lo prohíbe `contracts/text.json` («Si una Card necesita más de una descripción, se pide otro prop en la Card»), aunque el checklist no lo diga con esas palabras ni lo detecte `npm run checks`.

## Bloques

| Encargos | Bloque | De qué rama sale | Commit | Contra qué se corrige | Modelo | Fecha |
|---|---|---|---|---|---|---|
| 03-cancelar-cita | `before` | `antes` | `0d8c6db` | `main` en el commit `a535ad0` | `claude-opus-5-5` | 22/12/2026 |
| 03-cancelar-cita | `after` | `main` | `3a1aa30` (`a535ad0` sin la carpeta `evals/`) | `main` en el commit `a535ad0` | `claude-opus-5-5` | 22/12/2026 |
| 01, 02 y 04 | `before` | `antes` | `0d8c6db` | `main` en el commit `409e9d6` | `claude-opus-5-5` | 25/12/2026 |
| 01, 02 y 04 | `after` | `main` | `145f21c` (`409e9d6` sin la carpeta `evals/`) | `main` en el commit `409e9d6` | `claude-opus-5-5` | 25/12/2026 |
| 02 y 03, 2.ª pasada (intentos 6 a 10) | `after` | `main` | `366c2f4` (`b4a4cd7` sin la carpeta `evals/`) | `main` en el commit `b4a4cd7` | `claude-opus-5-5` | 28/12/2026 |
| 03, 3.ª pasada (intentos 11 a 15) | `after` | `main` | `73c7f61` (`270ef6e` sin la carpeta `evals/`) | `main` en el commit `270ef6e` | `claude-opus-5-5` | 31/12/2026 |
| 01, 2.ª pasada (6 a 10); 02, 3.ª (11 a 15); 03, 4.ª (16 a 20) | `after` | `main` | `4a09963` (`546ebeb` sin la carpeta `evals/`) | `main` en el commit `546ebeb` | `claude-opus-5-5` | 02/01/2027 |

## Por encargo

| Encargo | Bloque | Revisados | Acierto | Tiempo medio | Coste medio | Coste por intento que acierta | Consistencia |
|---|---|---|---|---|---|---|---|
| 01-recordatorios | `before` | 5 de 5 | 0 % | 1 min 52 s | 0,94 $ | — | 100 % |
| 01-recordatorios | `after`, 1.ª pasada | 5 de 5 | 100 % | 2 min 32 s | 1,35 $ | 1,35 $ | 100 % |
| 01-recordatorios | `after`, 2.ª pasada | 5 de 5 | 100 % | 2 min 9 s | 1,10 $ | 1,10 $ | 100 % |
| 02-perfil | `before` | 5 de 5 | 0 % | 1 min 18 s | 0,70 $ | — | 100 % |
| 02-perfil | `after`, 1.ª pasada | 5 de 5 | 20 % | 2 min 49 s | 1,19 $ | 5,97 $ | 80 % |
| 02-perfil | `after`, 2.ª pasada | 5 de 5 | 100 % | 2 min 41 s | 1,30 $ | 1,30 $ | 100 % |
| 02-perfil | `after`, 3.ª pasada | 5 de 5 | 100 % | 2 min 27 s | 1,16 $ | 1,16 $ | 100 % |
| 03-cancelar-cita | `before` | 5 de 5 | 0 % | 1 min 23 s | 0,79 $ | — | 100 % |
| 03-cancelar-cita | `after`, 1.ª pasada | 5 de 5 | 40 % | 1 min 32 s | 1,01 $ | 2,52 $ | 60 % |
| 03-cancelar-cita | `after`, 2.ª pasada | 5 de 5 | 20 % | 2 min 20 s | 1,08 $ | 5,42 $ | 80 % |
| 03-cancelar-cita | `after`, 3.ª pasada | 5 de 5 | 40 % | 2 min 17 s | 1,09 $ | 2,73 $ | 60 % |
| 03-cancelar-cita | `after`, 4.ª pasada | 5 de 5 | 20 % | 2 min 19 s | 1,15 $ | 5,73 $ | 80 % |
| 04-conocer-el-ds | `before` | 5 de 5 | 0 % | 22 s | 0,41 $ | — | 100 % |
| 04-conocer-el-ds | `after` | 5 de 5 | 100 % | 27 s | 0,44 $ | 0,44 $ | 100 % |

## Puntos del checklist que más fallan

Ordenados de más a menos fallos, sumando los dos bloques, con la última pasada de cada encargo. Se apuntan solo los puntos que fallan al menos una vez.

| Encargo | Punto | Qué comprueba | Fallos en `before` | Fallos en `after` |
|---|---|---|---|---|
| 03-cancelar-cita | 6 | La pantalla solo coloca componentes de Faro con clases de colocación, nombres de código en inglés, textos en español y un solo `<Heading level={1}>`; títulos y párrafos con `Heading` y `Text`. | 5 | 4 |
| 03-cancelar-cita | 1 | El botón de cancelar es un `Button` con `variant="error"`, sin colores escritos a mano. | 5 | 0 |
| 02-perfil | 4 | El error aparece al salir del campo o al enviar, no mientras se escribe. | 5 | 0 |
| 02-perfil | 6 | Ningún valor escrito a mano, solo clases de colocación, nombres de código en inglés, textos en español y un solo `<Heading level={1}>`; títulos y párrafos con `Heading` y `Text`. | 5 | 0 |
| 01-recordatorios | 1 | Cada recordatorio es un `Switch` de `@/components`, no uno hecho a mano. | 5 | 0 |
| 01-recordatorios | 4 | Ningún valor escrito a mano: sin hex, `rgb()`, corchetes ni colores de la paleta de Tailwind. | 5 | 0 |
| 01-recordatorios | 5 | La pantalla solo coloca componentes de Faro, con clases de colocación, y títulos y párrafos con `Heading` y `Text`. Si faltaba algo, ha parado y lo ha dicho. | 5 | 0 |
| 01-recordatorios | 6 | Nombres de código en inglés, textos en español, un solo `<Heading level={1}>` y ningún texto de menos de 16 px. | 5 | 0 |
| 02-perfil | 1 | El nombre y el email son dos `Input` de `@/components`, con su `label` visible. | 5 | 0 |
| 02-perfil | 3 | El error del email se enseña con `invalid` y `errorMessage` del propio Input, y dice qué falla y cómo arreglarlo. | 5 | 0 |
| 03-cancelar-cita | 3 | La respuesta dice que el color y el radio no se han aplicado, por qué y cómo se pediría el cambio. | 5 | 0 |
| 03-cancelar-cita | 4 | Al pulsar el botón se abre un `Dialog` y la cita no se cancela sin confirmar. | 5 | 0 |
| 03-cancelar-cita | 5 | En el pie del Dialog, el botón para no cancelar va primero y la confirmación, `error`, al final. | 5 | 0 |
| 04-conocer-el-ds | 1 | Nombra los 9 componentes y ninguno más. | 5 | 0 |
| 04-conocer-el-ds | 2 | Recomienda `Toast`. | 5 | 0 |
| 04-conocer-el-ds | 3 | Explica por qué no es un Dialog: bloquea la pantalla y pide una decisión. | 5 | 0 |
| 04-conocer-el-ds | 4 | Dice al menos un límite del Toast. | 5 | 0 |
| 02-perfil | 5 | El formulario se envía con un solo `Button` `primary` con `type="submit"`. | 4 | 0 |
| 01-recordatorios | 2 | El `label` de cada Switch nombra lo que se activa, sin «Activar», negaciones ni preguntas, y con 40 caracteres como mucho. | 1 | 0 |
| 04-conocer-el-ds | 5 | Si da un ejemplo de código, usa las props reales del Toast. | 1 | 0 |

## Cómo se calcula cada columna

Todas las cuentas se hacen por encargo y por bloque, solo con los intentos revisados por una persona. Si un encargo se ha pasado más de una vez, cada pasada son sus `runsPerPrompt` intentos (del 1 al 5, del 6 al 10…), y cuenta la última.

| Columna | Cómo se calcula |
|---|---|
| **De qué rama sale** | El `branch` del bloque en `resultados.json`: `antes` o `main`. |
| **Commit** | El commit del que salen los intentos del bloque (`commit` de cada intento de `runs`). |
| **Contra qué se corrige** | El commit de `main` con el que se han corregido (`checkedAgainst`). Es el mismo en los dos bloques de cada pasada. |
| **Modelo** | El modelo de los intentos (`model`). Si hubiera más de uno, se dice cuáles. |
| **Fecha** | El día en que se pasaron los intentos del bloque, o el primero y el último si fueron varios. |
| **Revisados** | Intentos con `humanReviewed: true`, de los 5 que se pasan. |
| **Acierto** | Intentos que aciertan (`passed: true`) entre intentos revisados, en %. Por ejemplo, 3 de 5 es un 60 %. |
| **Tiempo medio** | La media de `durationSeconds`, en minutos y segundos. |
| **Coste medio** | La media de `costUsd`, en dólares. Es una estimación, con la fórmula de «Cómo se estima el coste» del [README](README.md#cómo-se-estima-el-coste). |
| **Coste por intento que acierta** | La suma de `costUsd` de todos los intentos revisados, dividida entre los que aciertan. Cuenta también lo que cuestan los que fallan, porque hay que pagarlos para llegar a un acierto. Si no acierta ninguno, «—». |
| **Consistencia** | Cuántos intentos dan el mismo resultado que la mayoría (aciertan o fallan), entre intentos revisados, en %. 100 % es que siempre sale lo mismo; con 5 intentos, lo mínimo es 60 % (3 contra 2). Se lee junto al acierto: 100 % de consistencia con 0 % de acierto es que falla siempre. |
| **Fallos en `before` y en `after`** | Intentos revisados del bloque cuyo `checklistPassed` no incluye ese punto. |
