let form = document.querySelector("#mortgage-form")
let amount = document.querySelector("#amount")
let term = document.querySelector("#term")
let rate = document.querySelector("#rate")
let empty = document.querySelector("#empty")
let filled = document.querySelector("#filled")
let monthly = document.querySelector("#monthly")
let total = document.querySelector("#total")
let pounds = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" })

form.addEventListener("submit", function (event) {
  event.preventDefault()

  let capital = amount.valueAsNumber
  let months = term.valueAsNumber * 12
  let interest = rate.valueAsNumber / 100 / 12
  let type = new FormData(form).get("mortgage-type")
  let payment = capital / months
  let remainingCapital = 0

  if (type === "interest") {
    payment = capital * interest
    remainingCapital = capital
  } else if (interest > 0) {
    payment = capital * interest / (1 - (1 + interest) ** -months)
  }

  monthly.textContent = pounds.format(payment)
  total.textContent = pounds.format(payment * months + remainingCapital)
  empty.hidden = true
  filled.hidden = false
})

form.addEventListener("reset", function () {
  empty.hidden = false
  filled.hidden = true
  monthly.textContent = ""
  total.textContent = ""
})