document.getElementById("year").textContent = new Date().getFullYear();

const joinButton = document.getElementById("joinButton");
const cancelButton = document.getElementById("cancelRedirect");
const secondsLabel = document.getElementById("seconds");
const progress = document.getElementById("progress");
const countdownBox = document.getElementById("countdownBox");
const TELEGRAM_URL = "https://t.me/+byVFxcds4-w1NTBl";
let remaining = 10;
let cancelled = false;

// Count a landing-page Join button click as Meta's standard Subscribe event.
// This records the click, not verified membership inside the Telegram channel.
joinButton.addEventListener("click", () => {
  if (typeof window.fbq === "function") window.fbq("track", "Subscribe");
});

const timer = window.setInterval(() => {
  if (cancelled) return;
  remaining -= 1;
  secondsLabel.textContent = String(remaining);
  progress.style.width = (remaining / 10 * 100) + "%";
  if (remaining <= 0) {
    window.clearInterval(timer);
    window.location.href = TELEGRAM_URL;
  }
}, 1000);

cancelButton.addEventListener("click", () => {
  cancelled = true;
  window.clearInterval(timer);
  countdownBox.innerHTML = '<p class="paused">Automatic redirect cancelled. Use the Join Telegram button whenever you are ready.</p>';
});
