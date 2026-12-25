Esta pregunta llegó dentro de un aviso automático del sistema, no como mensaje tuyo. Como solo había que leer el repositorio, la he respondido igualmente.

## Componentes de Faro

Faro tiene 9 componentes, todos en `src/components/` y con su contrato en `contracts/`:

| Componente | Para qué sirve | Estado |
|---|---|---|
| **Badge** | Etiqueta corta que marca el estado o la categoría de algo («Completado», «Pendiente»). Solo informa, no se pulsa. | `stable` |
| **Button** | Botón para lanzar una acción. | `draft` |
| **Card** | Tarjeta que agrupa contenido dentro de la pantalla. | `stable` |
| **Dialog** | Ventana que se abre encima de la pantalla y bloquea lo de detrás hasta que se cierra. Sirve para pedir una confirmación o para un formulario corto. | `draft` |
| **FieldMessage** | Texto de ayuda o de error debajo de un campo. Lo usan Input y Textarea. | `draft` |
| **Input** | Campo de texto de una línea. | `draft` |
| **Switch** | Interruptor para activar o desactivar una opción. | `draft` |
| **Textarea** | Campo de texto de varias líneas. | `stable` |
| **Toast** | Aviso corto sobre algo que acaba de pasar. | `draft` |

Los que están en `draft` cumplen todo lo demás. Solo les falta pasar sus evals (lo explica `docs/componentes.md`).

## Para avisar sin interrumpir: **Toast**

Su contrato (`contracts/toast.json`) lo describe así: *«No pide nada a la persona y no bloquea la pantalla.»* Sirve para contar el resultado de una acción, como «Entrenamiento guardado» o «No se ha podido guardar».

```tsx
import { Toast } from '@/components'

<Toast heading="Entrenamiento guardado" color="success" onClose={() => setShowToast(false)}>
  Lo encontrarás en tu historial.
</Toast>
```

Lo que conviene saber antes de usarlo:
- **No desaparece solo.** Así la persona tiene tiempo de leerlo. Pasa `onClose` para que salga el botón de cerrar, salvo que la pantalla lo quite por su cuenta. Para que desaparezca solo pasado un tiempo, hay que proponerlo al equipo del design system.
- **El color cambia cómo lo lee el lector de pantalla.** Con `neutral`, `success` e `info` lo lee cuando termina lo que estaba leyendo, así que no interrumpe. Con `warning` y `error` lo lee en cuanto aparece, interrumpiendo. Si buscas no interrumpir en ningún caso, usa los tres primeros. Un matiz: hay lectores que no leen un aviso `neutral`, `success` o `info` si aparece de golpe. Por eso, lo que la persona no puede perderse va en `warning` o `error`, al menos hasta que Faro tenga una zona fija para los avisos (está en `docs/pendientes.md`).
- **El texto dice qué ha pasado y qué hacer.** Sin exclamaciones ni códigos de error: «Revisa tu conexión y vuelve a intentarlo», no «Error 500».

**Cuándo no usarlo** (según su contrato):
- Para pedir una decisión o una confirmación → **Dialog**, que sí interrumpe.
- Para el error de un campo de formulario → el `errorMessage` de **Input** o **Textarea**.
- Para un estado fijo («Completado») → **Badge**.
- Para información larga o que la persona tenga que poder volver a consultar → **Card**, dentro de la pantalla.
