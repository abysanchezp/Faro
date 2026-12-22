# Resultados

Cuántas veces acierta Claude con Faro, sin las reglas del design system (`before`, rama `antes`) y con ellas (`after`, `main`). Cómo se pasan los intentos está en el [README](README.md), y los datos de cada intento, en [resultados.json](resultados.json).

**Solo cuentan los intentos revisados por una persona** (`humanReviewed: true`). Todavía no hay ninguno: las tablas están vacías.

## Bloques

| Bloque | De qué rama sale | Commit | Contra qué se corrige | Modelo | Fecha |
|---|---|---|---|---|---|
| `before` | `antes` | — | `main` en el commit — (ADR-001, contratos y tokens) | — | — |
| `after` | `main` | — | `main` en el commit — (ADR-001, contratos y tokens) | — | — |

## Por encargo

| Encargo | Bloque | Revisados | Acierto | Tiempo medio | Coste medio | Coste por intento que acierta | Consistencia |
|---|---|---|---|---|---|---|---|
| 01-recordatorios | `before` | 0 de 5 | — | — | — | — | — |
| 01-recordatorios | `after` | 0 de 5 | — | — | — | — | — |
| 02-perfil | `before` | 0 de 5 | — | — | — | — | — |
| 02-perfil | `after` | 0 de 5 | — | — | — | — | — |
| 03-cancelar-cita | `before` | 0 de 5 | — | — | — | — | — |
| 03-cancelar-cita | `after` | 0 de 5 | — | — | — | — | — |
| 04-conocer-el-ds | `before` | 0 de 5 | — | — | — | — | — |
| 04-conocer-el-ds | `after` | 0 de 5 | — | — | — | — | — |

## Puntos del checklist que más fallan

Ordenados de más a menos fallos, sumando los dos bloques. Se apuntan solo los puntos que fallan al menos una vez.

| Encargo | Punto | Qué comprueba | Fallos en `before` | Fallos en `after` |
|---|---|---|---|---|
| — | — | — | — | — |

## Cómo se calcula cada columna

Todas las cuentas se hacen por encargo y por bloque, solo con los intentos revisados por una persona.

| Columna | Cómo se calcula |
|---|---|
| **De qué rama sale** | El `branch` del bloque en `resultados.json`: `antes` o `main`. |
| **Commit** | El commit del que salen los intentos del bloque (`commit` de cada intento de `runs`). |
| **Contra qué se corrige** | El commit de `main` con el que se han corregido (`checkedAgainst`). Es el mismo en los dos bloques. |
| **Modelo** | El modelo de los intentos (`model`). Si hubiera más de uno, se dice cuáles. |
| **Fecha** | El día en que se pasaron los intentos del bloque, o el primero y el último si fueron varios. |
| **Revisados** | Intentos con `humanReviewed: true`, de los 5 que se pasan. |
| **Acierto** | Intentos que aciertan (`passed: true`) entre intentos revisados, en %. Por ejemplo, 3 de 5 es un 60 %. |
| **Tiempo medio** | La media de `durationSeconds`, en minutos y segundos. |
| **Coste medio** | La media de `costUsd`, en dólares. Es una estimación, con la fórmula de «Cómo se estima el coste» del [README](README.md#cómo-se-estima-el-coste). |
| **Coste por intento que acierta** | La suma de `costUsd` de todos los intentos revisados, dividida entre los que aciertan. Cuenta también lo que cuestan los que fallan, porque hay que pagarlos para llegar a un acierto. Si no acierta ninguno, «—». |
| **Consistencia** | Cuántos intentos dan el mismo resultado que la mayoría (aciertan o fallan), entre intentos revisados, en %. 100 % es que siempre sale lo mismo; con 5 intentos, lo mínimo es 60 % (3 contra 2). Se lee junto al acierto: 100 % de consistencia con 0 % de acierto es que falla siempre. |
| **Fallos en `before` y en `after`** | Intentos revisados del bloque cuyo `checklistPassed` no incluye ese punto. |
