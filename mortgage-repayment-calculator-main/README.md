# Calculadora de hipoteca

Práctica en parejas de JavaScript y DOM para la **UF1842 del IFCD0210**. El HTML y el CSS están preparados. Abrid `index.html` con Live Server y completad `script.js`.

[Abrir la demo en GitHub Pages](https://omiras.github.io/retos-front-end-mentor-adaptados/mortgage-repayment-calculator-main/)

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

## Cómo se calculan la cuota y el total

En los dos ejemplos partimos de un préstamo de **300.000 £**, un plazo de **25 años** y un interés anual del **5,25 %**. Primero convertimos el plazo y el interés a meses.

1. **Número de cuotas.** 25 años × 12 meses = **300 cuotas**.
2. **Interés mensual.** 5,25 ÷ 100 ÷ 12 = **0,004375** en decimal, equivalente al **0,4375 % mensual**.

### Amortización del capital y los intereses

Cada cuota incluye una parte de capital y otra de intereses. Al terminar el plazo, se ha devuelto todo el capital.

1. **Calculamos el numerador.** 300.000 £ × 0,004375 = **1.312,50 £**.
2. **Calculamos el denominador de la cuota fija.** Elevamos 1 + 0,004375 a −300, lo que equivale a dividir 1 entre (1,004375) elevado a 300. Obtenemos aproximadamente 0,26991795. Restamos ese valor de 1 y obtenemos **0,73008205**.
3. **Calculamos la cuota mensual.** Dividimos el numerador entre el denominador. 1.312,50 £ ÷ 0,73008205 ≈ **1.797,7431455 £**. En pantalla se muestran **1.797,74 £ al mes**.
4. **Calculamos el total del plazo.** Multiplicamos la cuota **antes de redondearla** por las 300 mensualidades. El resultado mostrado es **539.322,94 £ en total**.

Si el interés anual es **0 %**, dividimos el capital entre las cuotas. Por ejemplo, **12.000 £ a un año** suponen 12.000 £ ÷ 12 = **1.000,00 £ al mes** y **12.000,00 £ en total**.

### Solo intereses

Cada cuota mensual cubre los intereses sobre el capital completo. Al terminar el plazo se devuelve el capital en un único pago.

1. **Calculamos la cuota mensual.** 300.000 £ × 0,004375 = **1.312,50 £ al mes**.
2. **Calculamos los intereses de todo el plazo.** 1.312,50 £ × 300 cuotas = **393.750,00 £ de intereses**.
3. **Sumamos el capital que se paga al final.** 393.750,00 £ + 300.000,00 £ = **693.750,00 £ en total**.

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