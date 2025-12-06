// Smooth scroll from button
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

/* Save / load feelings text to localStorage */
const FEELINGS_KEY = "talkToSomeone_feelings";

function saveFeelings() {
  const box = document.getElementById("feelingsBox");
  const status = document.getElementById("saveStatus");
  if (!box || !status) return;

  localStorage.setItem(FEELINGS_KEY, box.value);
  status.textContent = "Saved locally in this browser ✔";
  setTimeout(() => (status.textContent = ""), 3000);
}

function clearFeelings() {
  const box = document.getElementById("feelingsBox");
  const status = document.getElementById("saveStatus");
  if (!box || !status) return;

  box.value = "";
  localStorage.removeItem(FEELINGS_KEY);
  status.textContent = "Cleared.";
  setTimeout(() => (status.textContent = ""), 2000);
}

// Load saved text on page load
window.addEventListener("DOMContentLoaded", () => {
  const box = document.getElementById("feelingsBox");
  if (box) {
    const saved = localStorage.getItem(FEELINGS_KEY);
    if (saved) box.value = saved;
  }
});

/* Breathing helper (very simple text timer) */
let breathingInterval = null;
const steps = [
  "Inhale slowly... (4 seconds)",
  "Hold your breath... (7 seconds)",
  "Exhale gently... (8 seconds)",
];

function startBreathing() {
  const status = document.getElementById("breathingStatus");
  if (!status) return;

  let index = 0;
  status.textContent = "Get comfortable and relax your shoulders...";
  clearInterval(breathingInterval);

  setTimeout(() => {
    status.textContent = steps[index];
    let count = 0;

    breathingInterval = setInterval(() => {
      count++;
      if (count === 1) {
        index++;
        if (index < steps.length) {
          status.textContent = steps[index];
        } else {
          status.textContent = "Good job. Repeat if you want.";
          clearInterval(breathingInterval);
        }
      }
    }, 4000); // rough timing
  }, 1500);
}

/* Random tips */
const tips = [
  "Drink a glass of water slowly. Notice the taste and temperature.",
  "Open your window or go to a balcony and take 5 deep breaths.",
  "Message someone you trust with a simple: “Hey, just saying hi.”",
  "Write down 3 small things that did not go wrong today.",
  "Turn off notifications on one app for a few hours.",
  "Listen to one calm song with your eyes closed.",
];

function showRandomTip() {
  const el = document.getElementById("tipText");
  if (!el) return;

  const index = Math.floor(Math.random() * tips.length);
  el.textContent = tips[index];
}