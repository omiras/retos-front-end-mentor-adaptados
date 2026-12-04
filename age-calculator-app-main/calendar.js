{
  let form = document.querySelector("#age-form")
  let day = document.querySelector("#birth-day")
  let month = document.querySelector("#birth-month")
  let year = document.querySelector("#birth-year")

  function updateDateLimits() {
    let today = new Date()
    let currentYear = today.getFullYear()
    let currentMonth = today.getMonth() + 1
    let bornThisYear = year.valueAsNumber === currentYear

    year.max = String(currentYear)
    month.max = String(bornThisYear ? currentMonth : 12)
    day.max = "31"

    if (month.value !== "") {
      let selectedYear = Math.min(currentYear, Math.max(1, year.valueAsNumber || 2000))
      let selectedMonth = month.valueAsNumber
      let lastDay = new Date(0)
      lastDay.setUTCFullYear(selectedYear, selectedMonth, 0)
      day.max = String(lastDay.getUTCDate())

      if (bornThisYear && selectedMonth === currentMonth) {
        day.max = String(today.getDate())
      }
    }
  }

  form.addEventListener("input", updateDateLimits)
  updateDateLimits()
}