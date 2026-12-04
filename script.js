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
    if (button.dataset.rating === selectedVoteRating) {
      button.style.backgroundColor = "hsl(0, 100%, 100%)"
      button.style.color = "hsl(216, 12%, 8%)"
    } else {
      button.style.backgroundColor = ""
      button.style.color = ""
    }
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
