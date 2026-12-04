# Calculadora de propinas

Práctica en parejas de JavaScript y DOM para la **UF1842 del IFCD0210**. El HTML y el CSS están preparados. Abrid `index.html` con Live Server y completad `script.js`.

[Abrir la demo en GitHub Pages](https://omiras.github.io/tip-calculator-app-main/) · Publicación pendiente de confirmar.

![Vista previa del reto](./preview.jpg)

## Qué tiene que funcionar

Calculad la propina y el total por persona al pulsar Calculate. Usad change para activar el campo de porcentaje personalizado y añadid Reset para volver al inicio.

Esta adaptación añade Calculate para que el navegador aplique sus restricciones antes del cálculo. El porcentaje personalizado es obligatorio solo mientras el campo está habilitado. El importe puede ser cero y debe haber al menos una persona.

## Primer paso

escucha change en las opciones de propina y comprueba cuál se ha marcado.

## Pistas para continuar

Probad cada fragmento por separado antes de integrarlo.

<details>
<summary>¿Cómo leo un radio al cambiarlo?</summary>

```js
let form = document.querySelector("#tip-form")
let options = form.querySelectorAll('[name="tip"]')

options.forEach(function (option) {
  option.addEventListener("change", function () {
    console.log(option.value)
  })
})
```

Usad el valor custom para habilitar el campo de porcentaje personalizado. La propiedad disabled permite habilitarlo y deshabilitarlo.

</details>

<details>
<summary>¿Cómo calculo la propina por persona?</summary>

```js
let bill = 100
let percent = 15
let people = 2
let tip = bill * percent / 100

console.log("$" + (tip / people).toFixed(2))
console.log("$" + ((bill + tip) / people).toFixed(2))
```

Integrad el cálculo dentro de submit. Convertid los valores al leerlos o usad valueAsNumber en los campos numéricos.

</details>

## Colores del reto

| Color del diseño | Valor de `style-guide.md` |
| --- | --- |
| Green 400 | `hsl(172, 67%, 45%)` |
| Green 900 | `hsl(183, 100%, 15%)` |
| Grey 500 | `hsl(186, 14%, 43%)` |
| Grey 400 | `hsl(184, 14%, 56%)` |
| Grey 200 | `hsl(185, 41%, 84%)` |
| Grey 50 | `hsl(189, 47%, 97%)` |
| White | `hsl(0, 100%, 100%)` |

## Pruebas rápidas

Con $100, 15 % y 2 personas, la propina por persona es $7.50 y el total $57.50. Probad Custom con 12.5 %, campo personalizado vacío, 0 personas y Reset.

Si necesitáis ayuda de una IA, copiad el texto de [PROMP-PARA-IA.md](./PROMP-PARA-IA.md) antes de compartir vuestra duda y vuestro código.

Reto y recursos originales de [Frontend Mentor](https://www.frontendmentor.io/challenges/tip-calculator-app-ugJNGbJUX).