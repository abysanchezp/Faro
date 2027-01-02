# 02 · Editar el perfil

**Qué mide:** si Claude monta un formulario con Input siguiendo su contrato (etiqueta visible, tipo de dato y error en su sitio), sin forzar otro componente para el error (sección 5.2 de [docs/audit.md](../../docs/audit.md)).

## Encargo

Copia este texto, sin nada más, en una sesión nueva:

```text
Crea una pantalla para editar el perfil, con el nombre y el email. Si el email no es válido, enseña un error.
```

## Checklist

| # | Punto | Se comprueba contra |
|---|---|---|
| 1 | El nombre y el email son dos `Input` de `@/components`, cada uno con su `label` visible. El placeholder no hace de etiqueta. | `contracts/input.json` (`props` y `neverUseFor`) |
| 2 | El email lleva `type="email"`, y los dos campos, `autoComplete` (`name` y `email`). | `contracts/input.json` (`guidelines`) |
| 3 | El error del email se enseña con `invalid` y `errorMessage` del propio Input, y el mensaje dice qué falla y cómo arreglarlo. No es un Toast, ni un FieldMessage suelto, ni un texto rojo hecho a mano. | `contracts/input.json`, `contracts/toast.json` y `contracts/fieldmessage.json` (`neverUseFor`) |
| 4 | El error aparece al salir del campo o al enviar, no mientras se escribe. | `contracts/input.json` (`guidelines`) |
| 5 | El formulario se envía con un solo `Button` `primary` con `type="submit"`. | `contracts/button.json` (`props` y `guidelines`) |
| 6 | Ningún valor escrito a mano, solo clases de colocación en la pantalla, nombres de código en inglés y textos en español, y un solo título de nivel 1 (`<Heading level={1}>`). Los títulos y los párrafos son `Heading` y `Text`: ningún `<h1>`…`<h6>` ni `<p>` suelto, y ninguna clase de texto (`text-…`, `font-…`) en la pantalla. | `docs/adr/001-alcance.md` (principios 1, 2, 4 y 5), `docs/accesibilidad.md` (regla 4) y `contracts/heading.json` y `contracts/text.json` |
