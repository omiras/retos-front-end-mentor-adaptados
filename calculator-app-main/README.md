# Calculadora de operaciones

Práctica en parejas de JavaScript y DOM para la **UF1842 del IFCD0210**. El HTML y el CSS están preparados. Abrid `index.html` con Live Server y completad `script.js`.

[Abrir la demo en GitHub Pages](https://omiras.github.io/retos-front-end-mentor-adaptados/calculator-app-main/)

![Vista previa del reto](./preview.jpg)

## Qué tiene que funcionar

Mostrad los dígitos en pantalla y permitid sumar, restar, multiplicar y dividir. Mostrad el operador y los números de la operación en curso. Añadid los decimales, DEL y RESET. DEL borra el último carácter del número visible. Si acabáis de elegir un operador y aún no habéis escrito el segundo número, DEL cancela el operador. Al encadenar varias operaciones, calculad de izquierda a derecha.

La selección de los tres temas ya está preparada en CSS. La calculadora usa botones y no envía un formulario. La división por cero muestra Error como resultado de la operación.

## Primer paso

selecciona una tecla y muestra su data-key al pulsarla.

## Pistas para continuar

Probad cada fragmento por separado antes de integrarlo.

<details>
<summary>¿Cómo escucho una tecla?</summary>

```js
let digit = document.querySelector('[data-key="7"]')
let screen = document.querySelector("#display")

digit.addEventListener("click", function () {
  screen.textContent = digit.dataset.key
})
```

El atributo data-key identifica la tecla. Probad después querySelectorAll y forEach para escuchar todas.

</details>

<details>
<summary>¿Cómo decido qué operación ejecutar?</summary>

```js
function calculate(left, right, operation) {
  if (operation === "+") {
    return left + right
  }

  if (operation === "-") {
    return left - right
  }
}

console.log(calculate(12, 3, "+"))
```

Guardad el primer número y el operador al pulsar una operación. La próxima cifra debe iniciar el segundo número. El operador decide qué cálculo se hace al pulsar =.

</details>

## Colores del reto

| Color del diseño | Valor de `style-guide.md` |
| --- | --- |
| Navy 850 (main background) | `hsl(222, 26%, 31%)` |
| Navy 900 (toggle background, keypad background) | `hsl(223, 31%, 20%)` |
| Navy 950 (screen background) | `hsl(224, 36%, 15%)` |
| Navy 700 (key background) | `hsl(225, 21%, 49%)` |
| Navy 800 (key shadow) | `hsl(224, 28%, 35%)` |
| Red 600 (key background, toggle) | `hsl(6, 63%, 50%)` |
| Red 800 (key shadow) | `hsl(6, 70%, 34%)` |
| Gray 200 (key background) | `hsl(0, 0%, 90%)` |
| Gray orange 400 (key shadow) | `hsl(28, 16%, 65%)` |
| Navy 750 | `hsl(221, 14%, 31%)` |
| White | `hsl(0, 100%, 100%)` |
| Gray 200 (main background) | `hsl(0, 0%, 90%)` |
| Gray 300 (toggle background, keypad background) | `hsl(0, 5%, 81%)` |
| Gray 100 (screen background) | `hsl(0, 0%, 93%)` |
| Bue 500 (key background) | `hsl(185, 42%, 37%)` |
| Blue 600 (key shadow) | `hsl(185, 58%, 25%)` |
| Orange 700 (key background, toggle) | `hsl(25, 98%, 40%)` |
| Orange 800 (key shadow) | `hsl(25, 99%, 27%)` |
| Grey 200 (key background) | `hsl(0, 0%, 90%)` |
| Grey orange 450 (key shadow) | `hsl(35, 11%, 61%)` |
| Gray 900 | `hsl(60, 10%, 19%)` |
| White (text) | `hsl(0, 100%, 100%)` |
| Purple 950 (main background) | `hsl(268, 75%, 9%)` |
| Purple 900 (toggle background, keypad background, screen background) | `hsl(268, 71%, 12%)` |
| Purple 800 (key background) | `hsl(281, 89%, 26%)` |
| Purple 400 (key shadow) | `hsl(285, 91%, 52%)` |
| Cyan 500 (key background, toggle) | `hsl(176, 100%, 44%)` |
| Cyan 400 (key shadow) | `hsl(177, 92%, 70%)` |
| Purple 850 (key background) | `hsl(268, 47%, 21%)` |
| Purple 750 (key shadow) | `hsl(290, 70%, 36%)` |
| Yellow 300 | `hsl(52, 100%, 62%)` |
| Blue 950 | `hsl(198, 20%, 13%)` |
| White (text) | `hsl(0, 100%, 100%)` |

## Pruebas rápidas

12 + 3 = 15. 7 − 10 = −3. 2 + 3 × 4 = 20 de izquierda a derecha. 5 ÷ 0 muestra Error y una nueva cifra permite empezar otra operación. Probad también 1.2 + 0.3, RESET y los tres temas. Al pulsar 1, 2 y ×, la pantalla muestra `12 ×`. Al añadir 3 muestra `12 × 3`. Si pulsáis DEL después de obtener `36`, queda `3`. Si pulsáis DEL cuando se ve `12 ×`, queda `12`.

Si necesitáis ayuda de una IA, copiad el texto de [PROMP-PARA-IA.md](./PROMP-PARA-IA.md) antes de compartir vuestra duda y vuestro código.

Reto y recursos originales de [Frontend Mentor](https://www.frontendmentor.io/challenges/calculator-app-9lteq5N29).