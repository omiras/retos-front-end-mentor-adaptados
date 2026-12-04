# Vista previa de una tarjeta

Práctica en parejas de JavaScript y DOM para la **UF1842 del IFCD0210**. El HTML y el CSS están preparados. Abrid `index.html` con Live Server y completad `script.js`.

[Abrir la demo en GitHub Pages](https://omiras.github.io/interactive-card-details-form-main/) · Publicación pendiente de confirmar.

![Vista previa del reto](./preview.jpg)

## Qué tiene que funcionar

Reflejad los datos en la tarjeta mientras se escribe. Al enviar el formulario válido, mostrad la confirmación. Al pulsar Continue, reiniciad el formulario y la vista previa.

Usad datos ficticios. El navegador comprueba los campos obligatorios y el formato con `required` y `pattern`. La fecha de caducidad comprueba el mes del 01 al 12 y el formato del año.

## Primer paso

actualiza #preview-name cuando cambie el campo #holder.

## Pistas para continuar

Probad cada fragmento por separado antes de integrarlo.

<details>
<summary>¿Cómo reflejo un solo campo?</summary>

```js
let holder = document.querySelector("#holder")
let preview = document.querySelector("#preview-name")

holder.addEventListener("input", function () {
  preview.textContent = holder.value || "Jane Appleseed"
})
```

Probad primero el nombre. Para los demás campos podéis repetir la técnica o extraer una función común.

</details>

<details>
<summary>¿Cómo cambio de pantalla al enviar?</summary>

```js
let form = document.querySelector("#card-form")

form.addEventListener("submit", function (event) {
  event.preventDefault()
  console.log("El navegador ha aceptado el formulario")
})
```

Cuando el envío llegue al listener, usad hidden para cambiar de vista. La acción Continue puede usar form.reset() y actualizar la tarjeta.

</details>

## Colores del reto

| Color del diseño | Valor de `style-guide.md` |
| --- | --- |
| Linear gradient (active input border) | `hsl(249, 99%, 64%)` a `hsl(278, 94%, 30%)` |
| Red 400 (input errors) | `hsl(0, 100%, 66%)` |
| White | `hsl(0, 100%, 100%)` |
| Gray 200 | `hsl(270, 3%, 87%)` |
| Gray 400 | `hsl(212, 12%, 71%)` |
| Purple 950 | `hsl(278, 68%, 11%)` |

## Pruebas rápidas

El nombre aparece al escribir. Un mes 13 o un CVC con letras impide la confirmación. Con 1234 5678 9123 0000, mes 08, año 30 y CVC 123, se muestra la confirmación. Continue restaura los datos de ejemplo.

Si necesitáis ayuda de una IA, copiad el texto de [PROMP-PARA-IA.md](./PROMP-PARA-IA.md) antes de compartir vuestra duda y vuestro código.

Reto y recursos originales de [Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-card-details-form-XpS8cKZDWw).