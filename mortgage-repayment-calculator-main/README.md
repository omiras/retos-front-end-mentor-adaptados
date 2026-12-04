# Calculadora de hipoteca

Práctica en parejas de JavaScript y DOM para la **UF1842 del IFCD0210**. El HTML y el CSS están preparados. Abrid `index.html` con Live Server y completad `script.js`.

[Abrir la demo en GitHub Pages](https://omiras.github.io/mortgage-repayment-calculator-main/) · Publicación pendiente de confirmar.

![Vista previa del reto](./preview.jpg)

## Qué tiene que funcionar

Mostrad la cuota mensual y el total pagado al enviar. Admitid amortización y solo intereses. Restaurad el panel inicial al restablecer el formulario.

En la modalidad de solo intereses, las cuotas mensuales cubren los intereses y el capital se abona al vencimiento. El total que mostramos incluye ese capital. Los campos se comprueban con type, required, min, max y step del HTML.

## Primer paso

escucha submit y lee el capital con valueAsNumber.

## Pistas para continuar

Probad cada fragmento por separado antes de integrarlo.

<details>
<summary>¿Cómo recupero una cantidad válida?</summary>

```js
let form = document.querySelector("#mortgage-form")
let amount = document.querySelector("#amount")

form.addEventListener("submit", function (event) {
  event.preventDefault()
  console.log(amount.valueAsNumber)
})
```

El navegador aplica los límites del HTML antes de disparar submit. Para saber qué radio está marcado, podéis leer new FormData(form).get("mortgage-type").

</details>

<details>
<summary>¿Cómo saco la cuota de amortización?</summary>

```js
let capital = 300000
let months = 25 * 12
let rate = 5.25 / 100 / 12
let cuota = capital / months

if (rate > 0) {
  cuota = capital * rate / (1 - (1 + rate) ** -months)
}

console.log(cuota.toFixed(2))
```

Multiplicad la cuota por los meses antes de redondear para obtener el total. En solo intereses la cuota es capital por interés mensual.

</details>

## Colores del reto

| Color del diseño | Valor de `style-guide.md` |
| --- | --- |
| Lime | `hsl(61, 70%, 52%)` |
| Red | `hsl(4, 69%, 50%)` |
| White | `hsl(0, 0%, 100%)` |
| Slate 100 | `hsl(202, 86%, 94%)` |
| Slate 300 | `hsl(203, 41%, 72%)` |
| Slate 500 | `hsl(200, 26%, 54%)` |
| Slate 700 | `hsl(200, 24%, 40%)` |
| Slate 900 | `hsl(202, 55%, 16%)` |

## Pruebas rápidas

Con £300,000, 25 años y 5.25 %, la amortización da £1,797.74 al mes y £539,322.94 en total. Solo intereses da £1,312.50 al mes y £693,750.00 con el capital al final. Con £12,000, un año y 0 %, la amortización da £1,000.00 al mes. Probad también un campo vacío y Clear All.

Si necesitáis ayuda de una IA, copiad el texto de [PROMP-PARA-IA.md](./PROMP-PARA-IA.md) antes de compartir vuestra duda y vuestro código.

Reto y recursos originales de [Frontend Mentor](https://www.frontendmentor.io/challenges/mortgage-repayment-calculator-Galx1LXK73).