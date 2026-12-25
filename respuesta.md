Faro tiene **cuatro componentes** por ahora. Están en `src/components/`, y la lista de `docs/componentes.md` coincide con ellos:

| Componente | Para qué sirve |
|---|---|
| **Button** | Botón de acción. Tiene cinco estilos (solid, soft, outline, ghost, danger), tres tamaños, puede llevar un icono o ser solo un icono, y tiene un estado de carga. |
| **Input** | Campo de texto con su etiqueta, un texto de ayuda y un mensaje de error en rojo. |
| **Card** | Tarjeta con título, descripción, icono, contenido y una zona inferior para botones. Tiene tres estilos: outlined, elevated y filled. |
| **Badge** | Etiqueta pequeña de color, con un icono opcional (por ejemplo, «Hierro» o «Completado»). |

**Para avisar a la usuaria sin interrumpirla, ninguno de los cuatro sirve.** Ese tipo de aviso se suele llamar *toast* o *alerta*: un mensaje que aparece, se puede leer y no bloquea lo que estás haciendo. Ninguno de los componentes actuales hace esto:

- Aparecer y desaparecer solo, o tener un botón para cerrarlo.
- Que el lector de pantalla lo lea en voz alta cuando aparece, sin mover el cursor de sitio (con `role="status"` / `aria-live="polite"`). Ningún componente lo tiene.
- Tener colores según el tipo de mensaje (información, éxito, atención, error) con un sentido fijo.

Lo más parecido que se puede hacer hoy son dos apaños:

- **Badge** con un color, por ejemplo `amber` para «Revisión pendiente». Sirve para un estado corto que se queda fijo en la pantalla, no para dar un mensaje.
- **Card** con el estilo `filled` y un icono, colocada dentro de la página. Se vería como un aviso, pero el lector de pantalla no la anunciaría.

**Mi recomendación** es crear un componente nuevo. Por ejemplo, un **Alert** que va dentro de la página y, más adelante, un **Toast** que aparece flotando y se cierra solo. Ambos anunciarían el mensaje de forma educada, sin robar el foco, y tendrían colores con significado. En una app para mujeres de más de 40 años conviene además que el texto sea grande y que el aviso no desaparezca demasiado rápido.

¿Quieres que cree el componente Alert, con sus ejemplos en Storybook, en la rama `intento/before/04-conocer-el-ds-2`?
