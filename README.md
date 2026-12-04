# Valoración interactiva

Práctica en parejas de JavaScript y DOM para la UF1842. El HTML y el CSS están preparados. Abrid `index.html` con Live Server y completad `script.js`.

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

## Pistas para continuar

<details>
<summary>¿Cómo selecciono los cinco botones?</summary>

`document.querySelectorAll("[data-rating]")` devuelve una colección con todos los botones de puntuación. Podéis recorrerla con un `for` clásico utilizando `.length` y el índice. Pensad qué comportamiento pueden compartir los cinco botones.

</details>

<details>
<summary>¿Cómo marco el botón elegido?</summary>

El CSS ya sabe pintar un botón con `aria-pressed="true"`. Podéis cambiar ese atributo con `setAttribute`. Probad a elegir primero el 2 y después el 5. ¿Qué valor debe tener el atributo en cada botón?

</details>

<details>
<summary>¿Cómo habilito el botón Submit?</summary>

El botón ya tiene el atributo `disabled` en el HTML y un estilo para ese estado en el CSS. Seleccionad el botón de envío y fijaos en su propiedad `disabled` en JavaScript. ¿Qué valor debe tener después de guardar una puntuación válida?

</details>

<details>
<summary>¿Qué hago al enviar el formulario?</summary>

Escuchad el evento `submit` del formulario y usad `event.preventDefault()` para evitar que la página se recargue. Comprobad el estado antes de cambiar de tarjeta. Para el resultado, tenéis el elemento `#rating-result` y la propiedad `textContent`. Para cambiar de tarjeta, podéis usar la propiedad `hidden` de cada sección.

</details>

<details>
<summary>Ampliación opcional · Burbujeo y delegación de eventos</summary>

Un `click` que ocurre en un botón también llega a su contenedor. Podéis poner un único listener en `.ratings` y comparar `event.target` (donde empezó el clic) con `event.currentTarget` (donde está el listener). `event.target.closest("[data-rating]")` busca el botón, incluso si se pulsa un elemento de dentro. Comprobad qué devuelve al pulsar en el hueco entre botones antes de intentar leer `dataset.rating`.

</details>

## Pruebas rápidas

| Acción | Qué debe pasar |
| --- | --- |
| Abrir la página sin elegir | **Submit** se ve deshabilitado y no se puede pulsar. |
| Elegir **2** y luego **5** | **Submit** se habilita al elegir **2** y solo el **5** queda marcado al final. |
| Pulsar **Submit** | Aparece la tarjeta de agradecimiento con «You selected 5 out of 5». |
| Recargar y repetir con **Tab**, **Espacio** o **Enter** | Se puede completar el flujo con el teclado. |

## Puesta en común

Tenéis cinco minutos. Enseñad el resultado y un fragmento clave del JS, explicad qué os costó más y mostrad una técnica que hayáis aprendido o entendido mejor.

Si necesitáis ayuda de una IA, copiad el contenido de [PROMP-PARA-IA.md](./PROMP-PARA-IA.md) antes de compartir vuestra duda y vuestro código.

Reto original y recursos visuales de [Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI). Los diseños de móvil, escritorio y estados están en `design/`. Los recursos están en `images/` y la guía de colores y tipografía en `style-guide.md`.