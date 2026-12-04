let selectedVoteRating = ""

let ratingButtons = document.querySelectorAll("[data-rating]")
let ratingForm = document.querySelector("#rating-form")
let ratingCard = document.querySelector("#rating-card")
let thanksCard = document.querySelector("#thanks-card")
let thanksTitle = document.querySelector("#thanks-title")
let ratingResult = document.querySelector("#rating-result")
let submitButton = ratingForm.querySelector(".submit")

function selectRating(event) {
  selectedVoteRating = event.currentTarget.dataset.rating
  submitButton.disabled = false

  for (let i = 0; i < ratingButtons.length; i++) {
    let button = ratingButtons[i]
    let isSelected = button.dataset.rating === selectedVoteRating
    button.setAttribute("aria-pressed", isSelected)
  }
}

function submitRating(event) {
  event.preventDefault()

  if (selectedVoteRating === "") {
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
