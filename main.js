
const dailyMessage = document.getElementById("dailyMessage");

const header = document.querySelector(".site-header");

const factOutput = document.getElementById("factOutput");
const facts = [
  "Lightsticks were originally designed as safety beacons.",
  "Fanchants are often written by fans.",
  "Photocard trading works like a real economy.",
  "Some fandoms fund billboards for birthdays.",
  "Streaming parties help songs stay on charts.",
  "Fans create ticketing guides and merch guides.",
  "Official apps use algorithms fans study closely."
];

function changeHeaderColor() {
  const colors = ["#ffd6e8", "#dcd3ff", "#c8f7ff", "#ffe9b5", "#ffc8dd", "#e5fdd1"];
  const pick = colors[Math.floor(Math.random() * colors.length)];
  header.style.backgroundColor = pick;
}

function updateFact() {
  const randomFact = facts[Math.floor(Math.random() * facts.length)];
  factOutput.textContent = randomFact;
}

document.getElementById("colorBtn").addEventListener("click", changeHeaderColor);
document.getElementById("factBtn").addEventListener("click", updateFact);

const today = new Date().getDay(); // 0–6
let message = "";

switch (today) {
  case 0: message = "Sunday: Relax & rewatch concert clips 💗"; break;
  case 1: message = "Monday: New Music Monday 🎧"; break;
  case 2: message = "Tuesday: Trendsetting Tuesday 🔥"; break;
  case 3: message = "Wednesday: Wallpaper Wednesday ✨"; break;
  case 4: message = "Thursday: Throwback Era Thursday ⏪"; break;
  case 5: message = "Friday: Fanart Friday 🎨"; break;
  case 6: message = "Saturday: Stage Day! Concert energy 🎤"; break;
}

dailyMessage.textContent = message;