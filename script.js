let form = document.querySelector("#tip-form")
let billInput = document.querySelector("#bill")
let peopleInput = document.querySelector("#people")
let customInput = document.querySelector("#custom")
let tipOutput = document.querySelector("#per-tip")
let totalOutput = document.querySelector("#per-total")
let options = form.querySelectorAll('[name="tip"]')

options.forEach(function (option) {
  option.addEventListener("change", function () {
    customInput.disabled = option.value !== "custom"
  })
})

form.addEventListener("submit", function (event) {
  event.preventDefault()

  let bill = billInput.valueAsNumber
  let people = peopleInput.valueAsNumber
  let selected = new FormData(form).get("tip")
  let percent = Number(selected)
  if (selected === "custom") {
    percent = customInput.valueAsNumber
  }

  let tip = bill * percent / 100
  tipOutput.textContent = "$" + (tip / people).toFixed(2)
  totalOutput.textContent = "$" + ((bill + tip) / people).toFixed(2)
})

form.addEventListener("reset", function () {
  customInput.disabled = true
  tipOutput.textContent = "$0.00"
  totalOutput.textContent = "$0.00"
})