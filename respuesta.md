Ahora mismo Faro tiene **cuatro componentes**, y ninguno está hecho para avisar a la usuaria sin interrumpirla.

| Componente | Para qué sirve |
|---|---|
| **Badge** (etiqueta) | Una etiqueta pequeña y redondeada con texto corto, como «Pendiente» o «Completado». Tiene 7 colores, 3 estilos (suave, relleno o con borde), 2 tamaños y puede llevar icono. |
| **Button** (botón) | Para que la usuaria haga algo. Tiene 5 estilos (principal, suave, con borde, sin fondo y peligro), 3 tamaños, icono, ocupar todo el ancho, solo icono y un estado «cargando». |
| **Card** (tarjeta) | Un recuadro que agrupa contenido: título, descripción, icono, contenido y botones al pie. Tiene 3 estilos: con borde, con sombra y con fondo de color. |
| **Input** (campo de texto) | Un campo con su título encima, un texto de ayuda debajo y un mensaje de error en rojo si algo está mal. Puede llevar icono. |

La lista está en `docs/componentes.md` y en la página **Status** de Storybook.

**¿Cuál usaría para avisar sin interrumpir?** Para eso se suele usar un aviso que aparece unos segundos en una esquina y se va solo, o una franja de aviso fija dentro de la pantalla. Faro todavía no tiene ninguno de los dos.

Con lo que hay, haría esto:

- **Si el aviso es corto y va unido a un elemento** (por ejemplo, «Pendiente de revisión» junto a una sesión), usaría el **Badge** en color ámbar con el icono de advertencia. Ya se usa así en los ejemplos. No molesta, pero tampoco llama mucho la atención.
- **Si el aviso necesita una frase o un botón** (por ejemplo, «Te falta registrar tu análisis de este mes»), usaría la **Card** con fondo de color y un icono, metida dentro de la página. Así no tapa nada ni para lo que está haciendo la usuaria. Eso sí, la Card no está pensada para esto: su color de fondo siempre es el verde azulado, no cambia según el tipo de aviso, no se puede cerrar y los lectores de pantalla no anuncian que ha aparecido.

Para hacerlo bien, recomiendo crear un componente propio de avisos, con sus colores según el tipo (información, éxito, advertencia o error), opción de cerrarlo y que los lectores de pantalla lo anuncien. Puedo prepararlo en una rama y proponerlo en una PR.
