let displayValue = "0"
let firstOperand = null
let operator = ""
let replaceDisplay = false
let screen = document.querySelector("#display")
let keys = document.querySelectorAll("[data-key]")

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

function handleKey(key) {
  if (key === "RESET") {
    reset()
  } else if (key === "DEL") {
    if (displayValue === "Error") {
      reset()
    } else if (!replaceDisplay) {
      displayValue = displayValue.slice(0, -1)
      if (displayValue === "" || displayValue === "-") {
        displayValue = "0"
      }
    }
  } else if (["+","-","*","/","="].includes(key)) {
    chooseOperation(key)
  } else {
    enterDigit(key)
  }
  screen.textContent = displayValue
}

keys.forEach(function (button) {
  button.addEventListener("click", function () {
    handleKey(button.dataset.key)
  })
})