let selectedVoteRating = ""

let ratingButtons = document.querySelectorAll("[data-rating]")
let ratingForm = document.querySelector("#rating-form")
let ratingCard = document.querySelector("#rating-card")
let thanksCard = document.querySelector("#thanks-card")
let thanksTitle = document.querySelector("#thanks-title")
let ratingResult = document.querySelector("#rating-result")
let ratingError = document.querySelector("#rating-error")

function selectRating(event) {
  selectedVoteRating = event.currentTarget.dataset.rating
  ratingError.textContent = ""

  for (let i = 0; i < ratingButtons.length; i++) {
    let button = ratingButtons[i]
    let isSelected = button.dataset.rating === selectedVoteRating
    button.setAttribute("aria-pressed", isSelected)
  }
}

function submitRating(event) {
  event.preventDefault()

  if (selectedVoteRating === "") {
    ratingError.textContent = "Please select a rating before submitting."
    return
  }

  ratingResult.textContent = selectedVoteRating
  ratingCard.hidden = true
  thanksCard.hidden = false
  thanksTitle.focus()
}

for (let i = 0; i < ratingButtons.length; i++) {
  ratingButtons[i].addEventListener("click", selectRating)
}

ratingForm.addEventListener("submit", submitRating)
