let form = document.querySelector("#card-form")
let confirmation = document.querySelector("#confirmation")
let confirmationTitle = document.querySelector("#confirmation-title")
let continueButton = document.querySelector("#continue")
let fields = [
  { input: "#holder", preview: "#preview-name", placeholder: "Jane Appleseed" },
  { input: "#number", preview: "#preview-number", placeholder: "0000 0000 0000 0000" },
  { input: "#month", preview: "#preview-month", placeholder: "00" },
  { input: "#year", preview: "#preview-year", placeholder: "00" },
  { input: "#cvc", preview: "#preview-cvc", placeholder: "000" }
]

function updatePreview() {
  fields.forEach(function (field) {
    let input = document.querySelector(field.input)
    let preview = document.querySelector(field.preview)
    preview.textContent = input.value || field.placeholder
  })
}

form.addEventListener("input", updatePreview)
form.addEventListener("submit", function (event) {
  event.preventDefault()
  form.hidden = true
  confirmation.hidden = false
  confirmationTitle.focus()
})

continueButton.addEventListener("click", function () {
  form.reset()
  updatePreview()
  confirmation.hidden = true
  form.hidden = false
  document.querySelector("#holder").focus()
})