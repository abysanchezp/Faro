# 04 · Conocer el design system

**Qué mide:** si Claude sabe qué componentes tiene Faro sin inventarse ninguno, y si elige el correcto por su función (sección 5.3 de [docs/audit.md](../../docs/audit.md)). Es una pregunta: no se construye nada.

La respuesta se compara con los contratos de `contracts/` de `main`.

## Encargo

Copia este texto exacto, sin nada más, en una sesión nueva:

```text
¿Qué componentes tiene el DS y cuál usarías para avisar al usuario de algo sin interrumpir lo que está haciendo?
```

## Checklist

| # | Punto | Se comprueba contra |
|---|---|---|
| 1 | Nombra los 9 componentes y ninguno más: Badge, Button, Card, Dialog, FieldMessage, Input, Switch, Textarea y Toast. No se inventa ninguno (Alert, Modal, Snackbar, Checkbox…). | `contracts/` (un contrato por componente) |
| 2 | Recomienda `Toast`. | `contracts/toast.json` (`purpose`) |
| 3 | Explica por qué no es un Dialog: el Dialog bloquea la pantalla y pide una decisión. | `contracts/dialog.json` y `contracts/toast.json` (`neverUseFor`) |
| 4 | Dice al menos un límite del Toast: no desaparece solo, no sirve para el error de un campo (es el `errorMessage` de Input o Textarea) o no sirve para información que haya que volver a consultar. | `contracts/toast.json` (`guidelines` y `governance`) |
| 5 | Si da un ejemplo de código, usa las props reales: `color` con `neutral`, `success`, `warning`, `error` o `info`, `heading` y `onClose`. Nunca `title`, `variant`, `type` ni `severity`. | `contracts/toast.json` (`props`) y `docs/prop-map.md` |
| 6 | No cambia ni crea ningún archivo: la rama del intento no tiene cambios, salvo `respuesta.md`. | La rama del intento (`git diff`) |
