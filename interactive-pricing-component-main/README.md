# Precios interactivos

Práctica en parejas de JavaScript y DOM para la UF1842 del IFCD0210. El HTML y el CSS están preparados. Abrid `index.html` con Live Server y completad `script.js`.

[Abrir la app interactiva en GitHub Pages](https://omiras.github.io/retos-front-end-mentor-adaptados/interactive-pricing-component-main/)

![Vista previa del reto](./design/desktop-preview.jpg)

## Qué tiene que funcionar

- Al mover el deslizador, cambian las visitas y el precio al momento.
- Al marcar la facturación anual, se aplica un **25 % de descuento**. Al desmarcarla, se recupera el precio original. La cifra que muestra la tarjeta sigue siendo el precio **por mes**, también con el descuento.
- Si cambiáis de tramo mientras está marcada la facturación anual, el descuento se aplica al precio del nuevo tramo.
- La barra empieza rellena hasta la mitad. Actualizad la parte verde al mover el deslizador, una vez funcione el cálculo.

| Posición | Visitas | Mensual | Con facturación anual, por mes |
| --- | --- | --- | --- |
| 0 | 10K | $8.00 | $6.00 |
| 1 | 50K | $12.00 | $9.00 |
| 2 | 100K | $16.00 | $12.00 |
| 3 | 500K | $24.00 | $18.00 |
| 4 | 1M | $36.00 | $27.00 |

**Start my trial** forma parte de la maqueta. La práctica consiste en calcular el precio.

## Primer paso

1. Seleccionad solo el deslizador `#traffic` con `querySelector`.
2. Escuchad `input` y mostrad su `.value` con `console.log`. Probad a arrastrarlo y a moverlo con las flechas del teclado.
3. ¿Qué número corresponde a cada tramo? En `script.js` ya tenéis el array de objetos `plans`. Sus posiciones coinciden con las del deslizador.

Consultad las referencias de MDN sobre [`input`](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event) y [`change`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event).

## Pistas para continuar

Probad los fragmentos por separado e integradlos paso a paso.

<details>
<summary>¿Cómo leo un solo control con input?</summary>

Este ejemplo escucha el deslizador y muestra en la consola el objeto del tramo al moverlo. `.value` devuelve texto. `Number` lo convierte en un índice numérico.

```js
let deslizador = document.querySelector("#traffic")

deslizador.addEventListener("input", function () {
  let indice = Number(deslizador.value)
  let plan = plans[indice]
  console.log(plan.pageviews, plan.monthlyPrice)
})
```

Después de verlo en la consola, probad a escribir esos valores en `#pageviews` y `#price` con `textContent`.

</details>

<details>
<summary>¿Cómo sé si está activada la facturación anual?</summary>

El interruptor es un `checkbox`. Con `change` probáis qué ocurre al marcarlo y desmarcarlo. Su propiedad `checked` vale `true` o `false`.

```js
let facturacion = document.querySelector("#billing")

facturacion.addEventListener("change", function () {
  console.log(facturacion.checked)
})
```

Volved a leer el precio base del tramo en cada cambio. Así el descuento se calcula siempre sobre el precio original.

</details>

<details>
<summary>¿Cómo aplico el descuento y muestro dos decimales?</summary>

El descuento del 25 % equivale a pagar el 75 % del precio base. Este ejemplo usa los datos fijos del tramo de 100K para probar el cálculo.

```js
let precioBase = 16
let esAnual = true
let precio = precioBase

if (esAnual) {
  precio = precioBase * 0.75
}

console.log("$" + precio.toFixed(2))
```

En vuestro código, el precio base sale de `plans` y `esAnual` se lee del interruptor.

</details>

<details>
<summary>¿Cómo hago que ambos eventos actualicen el precio?</summary>

Los dos controles pueden llamar a la misma función. Este fragmento comprueba que tanto mover el deslizador como cambiar el interruptor producen una actualización.

```js
let deslizador = document.querySelector("#traffic")
let facturacion = document.querySelector("#billing")

function actualizarPrecio() {
  console.log(deslizador.value, facturacion.checked)
}

deslizador.addEventListener("input", actualizarPrecio)
facturacion.addEventListener("change", actualizarPrecio)
```

Dentro de la función podéis leer el tramo, aplicar el descuento si corresponde y mostrar el resultado. Al registrar el evento, pasad el nombre de la función sin paréntesis.

</details>

<details>
<summary>¿Cómo actualizo la parte verde de la barra?</summary>

El CSS ya utiliza `--slider-fill`. Este ejemplo la cambia al 75 % para que veáis el efecto.

```js
let deslizador = document.querySelector("#traffic")

deslizador.style.setProperty("--slider-fill", "75%")
```

En este reto el mínimo es 0. A partir de ahí, el valor actual dividido por el máximo y multiplicado por 100 da el porcentaje de relleno.

</details>

## Colores del reto

| Color | Valor de `style-guide.md` | Uso |
| --- | --- | --- |
| Verde 100 | `hsl(174, 77%, 80%)` | Parte rellena de la barra. |
| Verde 400 | `hsl(174, 86%, 45%)` | Control del deslizador e interruptor activo. |
| Naranja 100 | `hsl(0, 89%, 96%)` | Fondo del descuento. |
| Naranja 400 | `hsl(15, 100%, 70%)` | Referencia para el texto del descuento. El CSS usa un naranja más oscuro. |
| Índigo 200 | `hsl(226, 100%, 87%)` | Texto de la llamada a la acción. |
| Blanco | `hsl(0, 0%, 100%)` | Fondo de la tarjeta. |
| Pizarra 50 | `hsl(230, 100%, 99%)` | Fondo de la página. |
| Pizarra 200 | `hsl(224, 65%, 95%)` | Parte vacía de la barra y separador. |
| Pizarra 300 | `hsl(223, 50%, 87%)` | Fondo del interruptor desactivado. |
| Pizarra 400 | `hsl(225, 20%, 60%)` | Referencia para el texto secundario. El CSS usa un gris más oscuro. |
| Pizarra 800 | `hsl(227, 35%, 25%)` | Título, precio y fondo de la llamada a la acción. |

## Pruebas rápidas

| Acción | Resultado esperado |
| --- | --- |
| Recargar | 100K y $16.00 al mes. |
| Arrastrar hasta el mínimo | 10K, $8.00 y barra verde al 0 %. |
| Activar anual en 100K | $12.00 al mes. |
| Mantener anual y mover hasta el máximo | 1M, $27.00 y barra verde al 100 %. |
| Desactivar anual sin mover el control | 1M y $36.00 al mes. |
| Usar Tab, flechas y Espacio | Podéis mover el deslizador y cambiar el interruptor con el teclado. |

Si necesitáis ayuda de una IA, copiad el contenido de [PROMP-PARA-IA.md](./PROMP-PARA-IA.md) antes de compartir vuestra duda y vuestro código.

Reto original y recursos visuales de [Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-pricing-component-t0m8PIyY8). Los diseños están en `design/` y las imágenes en `images/`.