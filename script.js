// Marriage Date: December 20, 2024
const marriageDate = new Date("2024-12-20T00:00:00")

// Language Toggle
const langToggle = document.getElementById("langToggle")
let currentLang = "en"

langToggle.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "bn" : "en"

  const enElements = document.querySelectorAll(".lang-en")
  const bnElements = document.querySelectorAll(".lang-bn")

  if (currentLang === "bn") {
    enElements.forEach((el) => (el.style.display = "none"))
    bnElements.forEach((el) => (el.style.display = el.classList.contains("day-name") ? "flex" : "block"))
  } else {
    enElements.forEach((el) => (el.style.display = el.classList.contains("day-name") ? "flex" : "block"))
    bnElements.forEach((el) => (el.style.display = "none"))
  }
})

// Update Anniversary Counter
function updateAnniversaryCounter() {
  const now = new Date()
  const diff = now - marriageDate

  const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25))
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const minutes = Math.floor(diff / (1000 * 60))

  document.getElementById("years").textContent = years
  document.getElementById("days").textContent = days
  document.getElementById("hours").textContent = hours.toLocaleString()
  document.getElementById("minutes").textContent = minutes.toLocaleString()
}

// Update Next Anniversary Countdown
function updateNextAnniversary() {
  const now = new Date()
  let nextAnniversary = new Date(now.getFullYear(), 11, 20) // December 20

  if (now > nextAnniversary) {
    nextAnniversary = new Date(now.getFullYear() + 1, 11, 20)
  }

  const diff = nextAnniversary - now

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)

  document.getElementById("nextDays").textContent = days
  document.getElementById("nextHours").textContent = hours
  document.getElementById("nextMinutes").textContent = minutes
  document.getElementById("nextSeconds").textContent = seconds
}

// Update Fun Stats
function updateFunStats() {
  const now = new Date()
  const diff = now - marriageDate

  const daysSince = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hoursSince = Math.floor(diff / (1000 * 60 * 60))
  const minutesSince = Math.floor(diff / (1000 * 60))
  const secondsSince = Math.floor(diff / 1000)

  // Heartbeats (average 70 bpm * 2 people) - Real-time calculation
  // Convert seconds to beats: 70 beats/min * 2 people = 140 beats/min = 2.333 beats/sec
  const heartbeats = Math.floor((secondsSince * 70 * 2) / 60).toLocaleString()
  document.getElementById("heartbeats").textContent = heartbeats

  // Tea Cups (assume 3 cups per day per person)
  const teaCups = (daysSince * 3 * 2).toLocaleString()
  document.getElementById("teaCups").textContent = teaCups

  // Smiles (assume 100 smiles per day per person)
  const smiles = (daysSince * 100 * 2).toLocaleString()
  document.getElementById("smiles").textContent = smiles

  // Nights
  const nights = daysSince.toLocaleString()
  document.getElementById("nights").textContent = nights

  // Meals (assume 3 meals per day)
  const meals = (daysSince * 3).toLocaleString()
  document.getElementById("meals").textContent = meals

  // Seconds
  const seconds = secondsSince.toLocaleString()
  document.getElementById("seconds").textContent = seconds

  // Words of Love (assume 500 words per day per person)
  const wordsOfLove = (daysSince * 500 * 2).toLocaleString()
  document.getElementById("wordsOfLove").textContent = wordsOfLove

  // Adventures Together (assume 1 adventure every 3 days)
  const adventures = Math.floor(daysSince / 3).toLocaleString()
  document.getElementById("adventures").textContent = adventures
}

// Initialize all counters
function initCounters() {
  updateAnniversaryCounter()
  updateNextAnniversary()
  updateFunStats()
}

// Update counters every second
initCounters()
setInterval(() => {
  updateAnniversaryCounter()
  updateNextAnniversary()
  updateFunStats()
}, 1000)

// Smooth scroll for any future anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Add animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

document.querySelectorAll(".counter-box, .stat-card, .message-card").forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(30px)"
  el.style.transition = "all 0.6s ease"
  observer.observe(el)
})
