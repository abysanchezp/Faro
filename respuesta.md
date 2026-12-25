Faro tiene **9 componentes**. Todos se importan desde `@/components`:

| Componente | Estado | Para qué sirve |
|---|---|---|
| **Badge** | stable | Etiqueta corta que marca un estado o una categoría («Completado», «Pendiente»). Solo informa, no se pulsa. |
| **Button** | draft | Lanza una acción al pulsarlo: guardar, empezar un entrenamiento, borrar… |
| **Card** | stable | Caja que agrupa la información de un mismo tema, como un entrenamiento o una comida. |
| **Dialog** | draft | Ventana que se abre encima y **bloquea** la pantalla hasta que se cierra. Sirve para confirmar algo o para un formulario corto. |
| **FieldMessage** | draft | Ayuda o error debajo de un campo de formulario. Lo usan Input y Textarea por dentro. |
| **Input** | draft | Campo de texto de una línea, con su etiqueta. |
| **Switch** | draft | Interruptor que activa o desactiva una opción al momento. |
| **Textarea** | stable | Campo de texto de varias líneas, con su etiqueta. |
| **Toast** | draft | Aviso corto que cuenta qué acaba de pasar. |

(«draft» quiere decir que el componente funciona, pero aún le falta algún criterio. En todos estos casos, lo que falta es que pasen sus evals.)

## Para avisar sin interrumpir: **Toast**

Según su contrato (`contracts/toast.json`), un Toast es un aviso que **no pide nada a la persona y no bloquea la pantalla**: «Entrenamiento guardado», «No hay conexión»… Ella puede seguir con lo que estaba haciendo.

```tsx
import { Toast } from '@/components'

<Toast color="success" heading="Entrenamiento guardado" onClose={() => setShowToast(false)}>
  Lo encontrarás en tu historial.
</Toast>
```

Hay que tener en cuenta varias cosas:

- **El color también decide cuánto «interrumpe» al lector de pantalla.** Con `neutral`, `success` o `info`, el lector espera a terminar lo que estaba leyendo. Con `error` o `warning`, lo lee al momento y corta lo que estaba leyendo. Para un aviso que de verdad no debe interrumpir, usa uno de los tres primeros.
- **No desaparece solo.** Así hay tiempo de leerlo con calma. Pásale `onClose` para que salga el botón de cerrar, o quítalo desde la pantalla, por ejemplo al cambiar de pantalla.
- **Pega:** con `neutral`, `success` o `info`, algunos lectores de pantalla no leen el aviso si aparece de golpe. Está apuntado en `docs/pendientes.md`: hasta que Faro tenga una zona fija para los avisos, usa `error` o `warning` para lo que no se puede perder.
- **Cuándo no es un Toast:** para pedir una decisión, usa **Dialog**. Para el error de un campo, el `errorMessage` de **Input** o **Textarea**. Para mostrar un estado fijo, **Badge**. Para información que la persona tenga que volver a consultar, una **Card** dentro de la pantalla.
