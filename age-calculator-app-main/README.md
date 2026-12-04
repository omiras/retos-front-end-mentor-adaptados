# Calculadora de edad

Práctica en parejas de JavaScript y DOM para la **UF1842 del IFCD0210**. El HTML y el CSS están preparados. Abrid `index.html` con Live Server y completad `script.js`.

[Abrir la demo en GitHub Pages](https://omiras.github.io/retos-front-end-mentor-adaptados/age-calculator-app-main/)

![Vista previa del reto](./preview.jpg)

## Qué tiene que funcionar

Calculad los años, meses y días transcurridos desde la fecha de nacimiento hasta hoy. Empezad mostrando los años y comprobad si el cumpleaños de este año ya ha pasado. Luego añadid meses y días.

La fecha se introduce en tres campos numéricos. El navegador aplica `required`, `min`, `max` y `step` para comprobarlos. El archivo `calendar.js` ya ajusta los límites de los campos al mes, al año y a la fecha actual. En `script.js` solo tenéis que calcular y mostrar la edad. Para el cálculo, si el día original no existe en el mes de destino se usa el último día de ese mes.

## Primer paso

Escuchad `submit` y mostrad el día, el mes y el año en la consola.

## Pistas para continuar

Probad cada fragmento por separado antes de integrarlo.

<details>
<summary>¿Cómo leo una fecha del formulario?</summary>

```js
let form = document.querySelector("#age-form")
let day = document.querySelector("#birth-day")
let month = document.querySelector("#birth-month")
let year = document.querySelector("#birth-year")

form.addEventListener("submit", function (event) {
  event.preventDefault()
  console.log(day.valueAsNumber, month.valueAsNumber, year.valueAsNumber)
})
```

`valueAsNumber` devuelve un número. Cuando construyáis la fecha en JavaScript, restad 1 al mes introducido porque enero es el mes 0. El navegador comprueba los campos antes de disparar `submit`.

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

Con hoy fijado al 04/12/2026, el 04/12/2000 da 26 años, 0 meses y 0 días. El 30/11/2000 da 26 años, 0 meses y 4 días. Probad también el 29/02/2000, el 29/02/2001, el 31/04/2000, una fecha futura y un campo vacío. El navegador debe impedir el envío en los cuatro últimos casos.

Si necesitáis ayuda de una IA, copiad el texto de [PROMP-PARA-IA.md](./PROMP-PARA-IA.md) antes de compartir vuestra duda y vuestro código.

Reto y recursos originales de [Frontend Mentor](https://www.frontendmentor.io/challenges/age-calculator-app-dF9DFFpj-Q).