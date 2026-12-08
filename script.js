const curtainScreen = document.getElementById("curtainScreen");
const openButton = document.getElementById("openInvitation");
const invitation = document.getElementById("invitation");
const music = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

openButton.addEventListener("click", async () => {
  curtainScreen.classList.add("opened");
  // Music can start after a direct user interaction; browsers may still block it.
  try {
    await music.play();
    musicLabel.textContent = "Pause music";
    musicToggle.classList.add("is-playing");
  } catch (error) {
    musicLabel.textContent = "Play music";
  }
  window.setTimeout(() => {
    curtainScreen.style.display = "none";
    invitation.classList.remove("hidden");
    document.body.classList.add("invitation-open");
    observeReveals();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 1900);
});

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicLabel.textContent = "Pause music";
      musicToggle.setAttribute("aria-label", "Pause background music");
    } catch (error) {
      musicLabel.textContent = "Add music file";
      alert("Please add your music file as assets/music.mp3, then try again.");
    }
  } else {
    music.pause();
    musicLabel.textContent = "Play music";
    musicToggle.setAttribute("aria-label", "Play background music");
  }
});

// Countdown to Mehndi, local time in Pakistan (PKT = UTC+05:00).
const mehndiDate = new Date("2026-12-18T18:00:00+05:00").getTime();
const baratDate = new Date("2026-12-19T18:00:00+05:00").getTime();
const countdownCaption = document.getElementById("countdownCaption");

function updateCountdown() {
  const now = Date.now();
  let target = mehndiDate;
  let label = "Counting down to Mehndi · 18 December 2026";

  if (now >= mehndiDate && now < baratDate) {
    target = baratDate;
    label = "Mehndi has begun — counting down to Barat · 19 December 2026";
  } else if (now >= baratDate) {
    document.getElementById("countdown").innerHTML =
      '<p class="section-subtitle">The celebrations have begun. Thank you for being part of our beautiful memories!</p>';
    countdownCaption.textContent = "Mahnoor Fatima & Muhammad Hassan · December 2026";
    return;
  }

  const distance = Math.max(0, target - now);
  document.getElementById("days").textContent = Math.floor(distance / 86400000);
  document.getElementById("hours").textContent = Math.floor((distance % 86400000) / 3600000);
  document.getElementById("minutes").textContent = Math.floor((distance % 3600000) / 60000);
  document.getElementById("seconds").textContent = Math.floor((distance % 60000) / 1000);
  countdownCaption.textContent = label;
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

let revealObserver;
function observeReveals() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => element.classList.add("visible"));
    return;
  }
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  elements.forEach(element => revealObserver.observe(element));
}
