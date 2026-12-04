let plans = [
  { pageviews: "10K", monthlyPrice: 8 },
  { pageviews: "50K", monthlyPrice: 12 },
  { pageviews: "100K", monthlyPrice: 16 },
  { pageviews: "500K", monthlyPrice: 24 },
  { pageviews: "1M", monthlyPrice: 36 }
]

let traffic = document.querySelector("#traffic")
let billing = document.querySelector("#billing")
let pageviews = document.querySelector("#pageviews")
let price = document.querySelector("#price")

function updatePricing() {
  let index = Number(traffic.value)
  let plan = plans[index]
  let monthlyPrice = plan.monthlyPrice

  if (billing.checked) {
    monthlyPrice = monthlyPrice * 0.75
  }

  pageviews.textContent = plan.pageviews
  price.textContent = "$" + monthlyPrice.toFixed(2)

  let fill = index / Number(traffic.max) * 100
  traffic.style.setProperty("--slider-fill", fill + "%")
}

traffic.addEventListener("input", updatePricing)
billing.addEventListener("change", updatePricing)
updatePricing()