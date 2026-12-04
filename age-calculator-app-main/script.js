let form = document.querySelector("#age-form")
let birthDay = document.querySelector("#birth-day")
let birthMonth = document.querySelector("#birth-month")
let birthYear = document.querySelector("#birth-year")
let yearsOutput = document.querySelector("#years")
let monthsOutput = document.querySelector("#months")
let daysOutput = document.querySelector("#days")

function dateAtMonth(date, monthOffset) {
  let target = new Date(date)
  target.setUTCDate(1)
  target.setUTCMonth(target.getUTCMonth() + monthOffset)

  let lastDay = new Date(target)
  lastDay.setUTCMonth(lastDay.getUTCMonth() + 1, 0)
  target.setUTCDate(Math.min(date.getUTCDate(), lastDay.getUTCDate()))
  return target
}

form.addEventListener("submit", function (event) {
  event.preventDefault()

  let birth = new Date(0)
  birth.setUTCFullYear(birthYear.valueAsNumber, birthMonth.valueAsNumber - 1, birthDay.valueAsNumber)
  let today = new Date()
  let end = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()))
  let totalMonths = (end.getUTCFullYear() - birth.getUTCFullYear()) * 12
  totalMonths += end.getUTCMonth() - birth.getUTCMonth()

  if (dateAtMonth(birth, totalMonths) > end) {
    totalMonths--
  }

  let lastMonth = dateAtMonth(birth, totalMonths)
  let days = (end - lastMonth) / 86400000
  yearsOutput.textContent = Math.floor(totalMonths / 12)
  monthsOutput.textContent = totalMonths % 12
  daysOutput.textContent = days
})
