const timer = document.querySelector("#timer-1");
const targetDate = new Date("Dec 31, 2026");

const daysEl = timer.querySelector('[data-value="days"]');
const hoursEl = timer.querySelector('[data-value="hours"]');
const minsEl = timer.querySelector('[data-value="mins"]');
const secsEl = timer.querySelector('[data-value="secs"]');

function pad(value) {
  return String(value).padStart(2, "0");
}

function updateTimer() {
  const currentTime = Date.now();
  const time = targetDate - currentTime;

  if (time <= 0) {
    clearInterval(timerId);
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minsEl.textContent = "00";
    secsEl.textContent = "00";
    return;
  }

  const days = Math.floor(time / (1000 * 60 * 60 * 24));
  const hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((time % (1000 * 60)) / 1000);

  daysEl.textContent = pad(days);
  hoursEl.textContent = pad(hours);
  minsEl.textContent = pad(mins);
  secsEl.textContent = pad(secs);
}

updateTimer();
const timerId = setInterval(updateTimer, 1000);
