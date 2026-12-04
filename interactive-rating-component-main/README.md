# Valoración interactiva

Práctica en parejas de JavaScript y DOM para la UF1842. El HTML y el CSS están preparados. Abrid `index.html` con Live Server y completad `script.js`.

[Abrir la app interactiva en GitHub Pages](https://omiras.github.io/retos-front-end-mentor-adaptados/interactive-rating-component-main/)

![Vista previa del reto](./preview.jpg)

## Qué tiene que funcionar

- Al pulsar una puntuación del 1 al 5, debe quedar seleccionada. Si se pulsa otra, solo la última queda marcada.
- Al pulsar **Submit** con una puntuación seleccionada, se oculta la tarjeta de valoración y aparece la de agradecimiento con el número elegido.
- **Submit** empieza deshabilitado. Se habilita al seleccionar una puntuación del 1 al 5.

## Primer paso

En `script.js` ya tenéis `let selectedVoteRating = ""`. Mientras esté vacía, todavía no hay una puntuación elegida.

1. Buscad el botón del **1** con `document.querySelector('[data-rating="1"]')`.
2. Escuchad su `click`. Dentro del evento, guardad el valor de `data-rating` en la variable de estado. Si el elemento se llama `boton`, podéis leerlo con `boton.dataset.rating`. El valor que recibís es texto.
3. Mostrad la variable con `console.log` y comprobad que al pulsar el botón se guarda `"1"`. Cuando funcione, pasad a los demás botones.

Para consultar cómo funciona `dataset`, tenéis la [guía de atributos `data-*` de MDN en español](https://developer.mozilla.org/es/docs/Web/HTML/How_to/Use_data_attributes) y la [referencia de `HTMLElement.dataset` de MDN en inglés](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset).

## Pistas para continuar

Probad cada fragmento por separado. Los ejemplos muestran una técnica cada vez y podéis integrarlos en vuestro código paso a paso.

<details>
<summary>¿Cómo selecciono un solo botón?</summary>

`querySelector` devuelve el primer elemento que coincide con el selector. Con `[data-rating="1"]` buscamos el botón cuya puntuación es **1**. Abrid la consola y pulsad ese botón para probar el ejemplo.

```js
let botonUno = document.querySelector('[data-rating="1"]')

botonUno.addEventListener("click", function () {
  console.log(botonUno.dataset.rating)
})
```

</details>

<details>
<summary>¿Cómo selecciono los cinco botones y uso forEach?</summary>

`querySelectorAll("[data-rating]")` devuelve todos los elementos que tienen ese atributo. Con `forEach`, la función se ejecuta una vez por cada botón. Su parámetro `boton` recibe un botón distinto en cada vuelta. Así podéis asociar el mismo comportamiento a los cinco.

```js
let botones = document.querySelectorAll("[data-rating]")

botones.forEach(function (boton) {
  boton.addEventListener("click", function () {
    console.log(boton.dataset.rating)
  })
})
```

Cuando lo probéis, sustituid el listener individual del primer ejemplo por este bloque. Después, guardad la puntuación en vuestra variable de estado en el lugar del `console.log`.

</details>

<details>
<summary>¿Cómo marco el botón elegido?</summary>

Podéis cambiar el estilo en línea del elemento con `elemento.style`. Este ejemplo marca el botón del **2**.

```js
let botonDos = document.querySelector('[data-rating="2"]')

botonDos.style.backgroundColor = "hsl(0, 100%, 100%)"
botonDos.style.color = "hsl(216, 12%, 8%)"
```

Para devolver un botón a su aspecto original, asignad `""` a las propiedades que cambiasteis. Así vuelven a aplicarse los estilos del CSS. Si vais del **2** al **5**, pensad a qué botón hay que quitarle los estilos y a cuál ponérselos.

</details>

<details>
<summary>¿Cómo habilito el botón Submit?</summary>

La propiedad `disabled` vale `true` cuando el botón está deshabilitado. Este ejemplo lo habilita al pulsar el **1**.

```js
let botonUno = document.querySelector('[data-rating="1"]')
let botonEnviar = document.querySelector(".submit")

botonUno.addEventListener("click", function () {
  botonEnviar.disabled = false
})
```

En vuestro ejercicio, colocad la habilitación después de guardar una puntuación, dentro del código que comparten los cinco botones.

</details>

<details>
<summary>¿Qué hago al enviar el formulario?</summary>

Escuchad `submit` en el formulario. `event.preventDefault()` evita que la página se recargue. Para probar el ejemplo, seleccionad un número con la habilitación ya implementada y pulsad **Submit**.

```js
let formulario = document.querySelector("#rating-form")

formulario.addEventListener("submit", function (event) {
  event.preventDefault()
  console.log("El formulario se ha enviado")
})
```

En vuestra solución, escribid la puntuación en `#rating-result` con `textContent`. Las dos tarjetas, `#rating-card` y `#thanks-card`, tienen la propiedad `hidden`. Ponedla a `true` para ocultar una tarjeta y a `false` para mostrarla.

</details>

<details>
<summary>Ampliación opcional · Burbujeo y delegación de eventos</summary>

El clic en un botón también llega a su contenedor. Este ejemplo usa un solo listener en `.ratings`. `event.target` indica dónde empezó el clic y `event.currentTarget` identifica el contenedor que lo escucha.

```js
let contenedor = document.querySelector(".ratings")

contenedor.addEventListener("click", function (event) {
  let boton = event.target.closest("[data-rating]")

  if (boton !== null) {
    console.log(boton.dataset.rating)
  }
})
```

Probad a pulsar un botón y luego el hueco entre botones. `closest` también encuentra el botón si el clic empezó en un elemento dentro de él. Si adoptáis este enfoque, usad el listener del contenedor en lugar de asignar un listener a cada botón con `forEach`.

</details>

## Colores del reto

| Color | Valor de `style-guide.md` | Uso |
| --- | --- | --- |
| Naranja 500 | `hsl(25, 97%, 53%)` | Fondo de **Submit** cuando está habilitado. |
| Blanco | `hsl(0, 100%, 100%)` | Títulos y fondo de la puntuación seleccionada. |
| Gris 500 | `hsl(217, 12%, 63%)` | Referencia para texto secundario. El CSS preparado usa un gris algo más claro. |
| Gris 900 | `hsl(213, 19%, 18%)` | Base del degradado de la tarjeta. |
| Gris 950 | `hsl(216, 12%, 8%)` | Fondo de la página y texto sobre el botón seleccionado. |

## Pruebas rápidas

| Acción | Qué debe pasar |
| --- | --- |
| Abrir la página sin elegir | **Submit** se ve deshabilitado y no se puede pulsar. |
| Elegir **2** y luego **5** | **Submit** se habilita al elegir **2** y solo el **5** queda marcado al final. |
| Pulsar **Submit** | Aparece la tarjeta de agradecimiento con «You selected 5 out of 5». |
| Recargar y repetir con **Tab**, **Espacio** o **Enter** | Se puede completar el flujo con el teclado. |

Si necesitáis ayuda de una IA, copiad el contenido de [PROMP-PARA-IA.md](./PROMP-PARA-IA.md) antes de compartir vuestra duda y vuestro código.

Reto original y recursos visuales de [Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI). Los diseños de móvil, escritorio y estados están en `design/`. Los recursos están en `images/` y la guía de colores y tipografía en `style-guide.md`.