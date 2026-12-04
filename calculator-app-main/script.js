let displayValue = "0"
let firstOperand = null
let operator = ""
let replaceDisplay = false
let screen = document.querySelector("#display")
let keys = document.querySelectorAll("[data-key]")
let symbols = { "+": "+", "-": "−", "*": "×", "/": "÷" }

function reset() {
  displayValue = "0"
  firstOperand = null
  operator = ""
  replaceDisplay = false
}

function calculate(left, right, operation) {
  let result
  switch (operation) {
    case "+": result = left + right; break
    case "-": result = left - right; break
    case "*": result = left * right; break
    case "/": result = left / right; break
  }
  if (!Number.isFinite(result)) {
    return "Error"
  }
  return String(Number(result.toPrecision(12)))
}

function chooseOperation(key) {
  if (displayValue === "Error") {
    return
  }
  if (operator !== "" && !replaceDisplay) {
    displayValue = calculate(firstOperand, Number(displayValue), operator)
  }
  if (displayValue === "Error" || key === "=") {
    firstOperand = null
    operator = ""
  } else {
    firstOperand = Number(displayValue)
    operator = key
  }
  replaceDisplay = true
}

function enterDigit(key) {
  if (replaceDisplay || displayValue === "Error") {
    displayValue = "0"
    replaceDisplay = false
  }
  if (key === ".") {
    if (!displayValue.includes(".")) {
      displayValue += "."
    }
  } else if (displayValue === "0") {
    displayValue = key
  } else {
    displayValue += key
  }
}

function deleteLast() {
  if (displayValue === "Error") {
    reset()
    return
  }

  if (replaceDisplay && operator !== "") {
    firstOperand = null
    operator = ""
    replaceDisplay = false
    return
  }

  // Quita el exponente entero para dejar un número que se pueda editar.
  let exponentIndex = displayValue.indexOf("e")
  let end = exponentIndex === -1 ? -1 : exponentIndex
  displayValue = displayValue.slice(0, end)
  if (displayValue === "" || displayValue === "-") {
    displayValue = "0"
  }
  replaceDisplay = false
}

function updateScreen() {
  screen.textContent = displayValue

  if (operator !== "") {
    let expression = firstOperand + " " + symbols[operator]
    if (!replaceDisplay) {
      expression += " " + displayValue
    }
    screen.textContent = expression
  }
}

function handleKey(key) {
  if (key === "RESET") {
    reset()
  } else if (key === "DEL") {
    deleteLast()
  } else if (["+","-","*","/","="].includes(key)) {
    chooseOperation(key)
  } else {
    enterDigit(key)
  }
  updateScreen()
}

keys.forEach(function (button) {
  button.addEventListener("click", function () {
    handleKey(button.dataset.key)
  })
})
