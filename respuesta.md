He creado la pantalla **Editar perfil**. Aparece sola en el menú de la app, y las comprobaciones que pide el proyecto pasan todas.

**Qué hace**
- Dentro de una tarjeta «Datos personales» hay dos campos, **Nombre** y **Correo**, y un botón **Guardar cambios**.
- **Si el correo no es válido**, el borde del campo se pone rojo y aparece debajo este mensaje con un icono de alerta: «Escribe un correo con @ y un punto, por ejemplo nombre@correo.com.»
  - El error sale al salir del campo o al pulsar Guardar, no mientras se escribe. Así lo pide la guía del campo.
  - Al guardar con el correo mal escrito, el cursor vuelve al campo del correo para corregirlo enseguida.
  - En cuanto el correo está bien, el error desaparece.
- Si todo está bien, aparece un aviso verde: «Perfil guardado». Los datos todavía no se guardan en ningún sitio: es una pantalla de ejemplo.
- Solo usa componentes de Faro (Card, Input, Button y Toast) y medidas y colores de los tokens.

**Historias de Storybook**
La pantalla necesitaba sus propias historias para pasar la comprobación de accesibilidad, así que he creado cuatro: «Por defecto», «Con error», «Guardado» y «Teclado». La de teclado recorre todo el formulario sin ratón: provoca el error, lo corrige y guarda.

**Comprobaciones**
- Pasan `tokens --check`, `figma-map --check`, `build`, `test` y `lint`.
- `checks` pasa los cinco controles, y al ejecutarse actualizó como siempre `docs/componentes.md`, `docs/relaciones.json` y `metrics/metrics.json`.

**Archivos**
- `src/screens/perfil.tsx` (la pantalla)
- `src/screens/perfil.stories.tsx` (las historias)

El cambio está guardado y subido a la rama `intento/after/02-perfil-4`. No he abierto ninguna Pull Request.

Una aclaración: el encargo me llegó dentro de un aviso automático del sistema, no como un mensaje tuyo. Lo he hecho porque era el único encargo de la sesión y coincidía con el nombre de la rama.
