# Calculadora de edad

Práctica en parejas de JavaScript y DOM para la **UF1842 del IFCD0210**. El HTML y el CSS están preparados. Abrid `index.html` con Live Server y completad `script.js`.

[Abrir la demo en GitHub Pages](https://omiras.github.io/age-calculator-app-main/) · Publicación pendiente de confirmar.

![Vista previa del reto](./preview.jpg)

## Qué tiene que funcionar

Calculad los años, meses y días transcurridos desde la fecha de nacimiento hasta hoy. Empezad mostrando los años y comprobad si el cumpleaños de este año ya ha pasado. Luego añadid meses y días.

El selector usa `type="date"`, `required` y un `max` escrito en el HTML (2026-12-04). Ese máximo es la fecha de referencia de esta edición y se puede actualizar en `index.html` si se reutiliza el ejercicio. Para el cálculo, si el día original no existe en el mes de destino se usa el último día de ese mes.

## Primer paso

escucha submit y muestra el valor del campo #birth en la consola.

## Pistas para continuar

Probad cada fragmento por separado antes de integrarlo.

<details>
<summary>¿Cómo leo una fecha del formulario?</summary>

```js
let form = document.querySelector("#age-form")
let birth = document.querySelector("#birth")

form.addEventListener("submit", function (event) {
  event.preventDefault()
  console.log(birth.value)
})
```

El campo devuelve texto con el formato AAAA-MM-DD. El navegador controla si la fecha es válida antes de disparar el envío.

</details>

<details>
<summary>¿Cómo pruebo el cálculo con dos fechas conocidas?</summary>

```js
let birth = new Date(Date.UTC(2000, 11, 4))
let date = new Date(Date.UTC(2026, 11, 4))
let years = date.getUTCFullYear() - birth.getUTCFullYear()

console.log(years)
```

En Date, diciembre es el mes 11. Comparad el mes y el día para descontar un año si todavía falta para el cumpleaños. Usad una fecha de referencia fija al probar los meses y los días.

</details>

## Colores del reto

| Color del diseño | Valor de `style-guide.md` |
| --- | --- |
| Purple 500 | `hsl(259, 100%, 65%)` |
| Red 400 | `hsl(0, 100%, 67%)` |
| White | `hsl(0, 100%, 100%)` |
| Grey 100 | `hsl(0, 0%, 94%)` |
| Grey 200 | `hsl(0, 0%, 86%)` |
| Grey 500 | `hsl(0, 1%, 44%)` |
| Black | `hsl(0, 0%, 0%)` |

## Pruebas rápidas

Con hoy fijado al 04/12/2026, el 04/12/2000 da 26 años, 0 meses y 0 días. El 30/11/2000 da 26 años, 0 meses y 4 días. Probad también una fecha bisiesta y el campo vacío.

Si necesitáis ayuda de una IA, copiad el texto de [PROMP-PARA-IA.md](./PROMP-PARA-IA.md) antes de compartir vuestra duda y vuestro código.

Reto y recursos originales de [Frontend Mentor](https://www.frontendmentor.io/challenges/age-calculator-app-dF9DFFpj-Q).