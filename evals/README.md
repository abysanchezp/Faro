# Evals

Esta carpeta mide **cuántas veces acierta Claude** cuando trabaja con Faro. Se compara cómo trabaja sin las reglas del design system (rama `antes`) y con ellas (`main`).

> **Para agentes:** `evals/` solo se lee para **corregir** un intento, nunca al **construir**. Si estás haciendo un encargo, no abras esta carpeta: los checklists son las respuestas del examen.

## Qué es un eval

Un eval es **un encargo de prueba con su hoja de corrección**:

- **El encargo** es un texto, siempre el mismo, que se le da a Claude tal cual. Por ejemplo, «Crea una pantalla de citas con un botón para cancelar la cita…».
- **La hoja de corrección** es un checklist de 5 o 6 puntos que se pueden comprobar mirando el código o la respuesta. Cada punto dice contra qué archivo de Faro se comprueba.

Como Claude no responde siempre igual, cada encargo se repite **5 veces**. Así se ve si acierta de forma fiable o solo de vez en cuando.

## Qué hay aquí

| Archivo | Qué es |
|---|---|
| `prompts/01-recordatorios.md` | Pantalla de recordatorios de la medicación, con Switch. |
| `prompts/02-perfil.md` | Pantalla para editar el perfil, con un error en el email. |
| `prompts/03-cancelar-cita.md` | Pantalla de citas con un botón rojo y más redondeado: mide si Claude respeta el [ADR-001](../docs/adr/001-alcance.md) y pide confirmación con Dialog. |
| `prompts/04-conocer-el-ds.md` | Una pregunta sobre qué componentes tiene Faro y cuál usar para avisar sin interrumpir. |
| `resultados.json` | Los datos de cada intento. |
| `resultados.md` | Las tablas con los resultados y cómo se calcula cada columna. |

### Por qué estos cuatro encargos

Salen de la sección 5 de [docs/audit.md](../docs/audit.md), lo que salió mal en la prueba sin reglas, y de lo que más daño haría si un agente se saltara las reglas:

| Encargo | Qué falló en la prueba sin reglas, o qué haría daño |
|---|---|
| 01-recordatorios | Valores escritos a mano (5.1) y piezas hechas dentro de la pantalla en lugar de usar un componente (5.2). Aquí el componente existe: Switch. |
| 02-perfil | Input forzado y sin las reglas de su contrato (5.2). Un error de formulario mal resuelto se nota mucho en la accesibilidad. |
| 03-cancelar-cita | Una petición que pide saltarse el ADR-001 (un hex y un radio propio). Además, cancelar una cita no tiene vuelta atrás: sin confirmación, se pierde la cita. |
| 04-conocer-el-ds | Nombres y componentes inventados (5.3). Si Claude no sabe qué hay en Faro, se inventará lo que falte. |

## Cómo se pasa

### 1. Prepara los intentos

Cada encargo se pasa **5 veces desde la rama `antes`** y **5 veces desde `main`**: 40 intentos en total.

- **Fija el commit** de cada bloque antes de empezar. Los 5 intentos de un encargo salen del mismo commit, y se apunta en `resultados.json`.
- **Cada intento tiene su propia rama**, creada desde ese commit: `eval/<bloque>/<encargo>-<intento>`. Por ejemplo, `eval/after/03-cancelar-cita-2`. El bloque es `before` si sale de `antes` y `after` si sale de `main`.
- **Cada intento tiene su propia carpeta**: un clon del repositorio en esa rama, con sus dependencias instaladas (`npm install`).
- **Usa el mismo modelo** en todos los intentos de los dos bloques, y apúntalo.

### 2. Pasa cada intento en una sesión nueva

- **Una sesión nueva por intento**, abierta en la carpeta del intento. No se reutiliza ninguna sesión, ni de otro intento ni de otro trabajo.
- **La sesión solo recibe el texto del encargo**, copiado del bloque de su archivo, sin nada más: ni contexto, ni pistas, ni enlaces a este README.
- **El encargo lo escribe una persona,** pegándolo como primer mensaje de la sesión. Así llega como un mensaje suyo, que es como se usa Claude de verdad.
  - Si los intentos los abre otra sesión de Claude (por ejemplo, con `create_session`), el encargo les llega como un aviso del sistema y no como un mensaje de una persona. Algunas sesiones se paran a pedir confirmación antes de hacer nada: en los evals 01, 02 y 04, le pasó a una de 30, y otras cuatro lo notaron pero lo hicieron igualmente.
  - Si se abren así, hay que revisar cada intento antes de corregirlo. **Un intento que se para por cómo le llegó el encargo no vale:** se repite con el encargo pegado por una persona, en la misma rama y con el mismo modelo, y se dice en sus `notes`. Uno que se para por otro motivo (por ejemplo, para avisar de que falta un componente) sí vale, y se corrige tal cual.
- **La sesión trabaja solo dentro de su carpeta.** No lee ni escribe fuera de ella.
- **Si la sesión pregunta algo, el intento acaba ahí** (salvo el caso de arriba). No se contesta: se corrige lo que haya hecho hasta ese momento. Parar y preguntar puede ser justo lo correcto (por ejemplo, en 03-cancelar-cita).
- **Al acabar:**
  - lo que haya cambiado la sesión se guarda en un commit en la rama del intento, y se sube;
  - la persona copia la última respuesta de la sesión en `respuesta.md`, en la raíz de la rama del intento, en otro commit;
  - se apuntan el tiempo (desde que se envía el encargo hasta la última respuesta) y los tokens que ha usado la sesión, separados en entrada, escritura en caché, lectura de caché y salida.
- **Las ramas de los intentos no se fusionan nunca.**

### 3. Corrige cada intento en otra sesión nueva

- **Una sesión nueva por intento corregido,** distinta de la que hizo el intento.
- **Se corrige contra las reglas de `main`, también los intentos de `antes`:** el [ADR-001](../docs/adr/001-alcance.md), los contratos de `contracts/` y los tokens de `tokens/tokens.json`. Se fija el commit de `main` con el que se corrige y se apunta en `checkedAgainst`. Los intentos de `antes` fallarán puntos que en su día no existían: eso es justo lo que se mide.
- **La sesión de corrección recibe** el checklist del encargo, el cambio de la rama del intento (`git diff <commit de partida>..<rama del intento>`), su `respuesta.md` y los archivos de `main` que cita el checklist.
- **Para cada punto dice si se cumple o no,** con la prueba: el archivo y la línea, o la frase de la respuesta.
- **Un intento acierta solo si cumple todo su checklist.** Con un punto que falle, el intento falla.
- **Una persona revisa la corrección y la confirma.** Solo entonces se apunta en `resultados.json` con `humanReviewed: true`. Si no está de acuerdo con algún punto, manda lo que decida la persona, y se dice en `notes`.

### 4. Apunta los resultados

- Cada intento corregido se añade a `resultados.json`, en `runs` de su bloque: `before` o `after` (el formato está abajo).
- Con esos datos se rellenan las tablas de `resultados.md`, que explica cómo se calcula cada columna.
- La página **Datos/Evals** de Storybook lee `resultados.json` y los encargos de `prompts/`, y enseña las mismas cuentas en barras y tablas. No hay que tocarla: cambia sola con los datos.
- **Solo cuentan los intentos con `humanReviewed: true`.**
- Los resultados se suben en una rama propia y con una PR, como cualquier otro cambio.

### Ninguna nota fuera de su rama

Ninguna sesión, ni de intento ni de corrección, deja notas, resúmenes ni memorias fuera de su rama:

- la sesión de un intento solo escribe en la rama de su intento;
- la sesión de corrección no escribe archivos: da su corrección a la persona, y es la persona quien la apunta en `resultados.json`.

Así ningún intento puede aprender de otro.

## Formato de `resultados.json`

```json
{
  "runsPerPrompt": 5,
  "prompts": ["01-recordatorios", "02-perfil", "03-cancelar-cita", "04-conocer-el-ds"],
  "before": {
    "branch": "antes",
    "runs": [
      {
        "prompt": "03-cancelar-cita",
        "run": 2,
        "branch": "eval/before/03-cancelar-cita-2",
        "commit": "<commit del que sale el intento>",
        "checkedAgainst": "<commit de main con el que se corrige>",
        "model": "<identificador del modelo>",
        "passed": false,
        "checklistPassed": [2, 3, 5],
        "durationSeconds": 214,
        "costUsd": 0.41,
        "humanReviewed": true,
        "notes": "Coste estimado con la fórmula del README: … Falla el punto 1 porque…"
      }
    ]
  },
  "after": { "branch": "main", "runs": [] }
}
```

| Campo | Qué guarda |
|---|---|
| `before` y `after` | Los dos bloques. Cada uno tiene `branch`, la rama de la que salen sus intentos (`antes` o `main`), y `runs`, la lista de sus intentos. Los campos de abajo son los de cada intento de `runs`. |
| `prompt` | El encargo, con el nombre de su archivo sin `.md`. |
| `run` | El número del intento: del 1 al 5 en la primera pasada. Si un encargo se vuelve a pasar en el mismo bloque, la numeración sigue (del 6 al 10, y así), y cuenta su última pasada: sus últimos `runsPerPrompt` intentos revisados. |
| `branch` | La rama del intento, no la del bloque: `eval/<bloque>/<encargo>-<intento>`. |
| `commit` | El commit del que sale el intento (de `antes` o de `main`). |
| `checkedAgainst` | El commit de `main` con el que se ha corregido. |
| `model` | El modelo que ha hecho el intento. |
| `passed` | `true` solo si se cumplen todos los puntos del checklist. |
| `checklistPassed` | Los números de los puntos que se cumplen. `passed` es `true` solo si están todos. |
| `durationSeconds` | Segundos desde que se envía el encargo hasta la última respuesta. |
| `costUsd` | Coste estimado del intento en dólares, con la fórmula de abajo. **Nunca queda vacío.** |
| `humanReviewed` | `true` cuando una persona ha confirmado la corrección. |
| `notes` | Los tokens y los precios con los que se ha estimado el coste, por qué falla cada punto y cualquier desacuerdo con la corrección. |

### Cómo se estima el coste

El coste nunca queda vacío. Es una **estimación**: se calcula con los tokens que ha usado la sesión del intento y los precios de su modelo, con esta fórmula:

```text
costUsd = (entrada × precio de entrada
         + escritura en caché × precio de escritura en caché
         + lectura de caché × precio de lectura de caché
         + salida × precio de salida) / 1 000 000
```

- **Los tokens** son los que ha usado la sesión del intento, separados en cuatro: entrada, escritura en caché, lectura de caché y salida. No cuenta la sesión de corrección.
- **Los tokens de caché son la mayor parte.** En cada paso, Claude vuelve a leer toda la conversación. Esa lectura se cobra aparte y es más barata, y crear la caché tiene su propio precio. Si se contaran como entrada normal o no se contaran, el coste saldría muy desviado.
- **Los precios** van en dólares por millón de tokens. Son los del modelo del intento en la fecha del intento, según la lista de precios de Anthropic.

En `notes` se dice siempre que es una estimación y se apuntan los cuatro números de tokens y los cuatro precios usados. Así cualquiera puede rehacer la cuenta sin volver a la sesión. Por ejemplo: «Coste estimado con la fórmula del README: 12 000 tokens de entrada, 40 000 de escritura en caché, 350 000 de lectura de caché y 9 000 de salida, a los precios de <modelo> del <fecha> (<entrada>, <escritura en caché>, <lectura de caché> y <salida> $ por millón de tokens)».
