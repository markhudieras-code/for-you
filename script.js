let yesBtn = document.getElementById("yesBtn");
let noBtn = document.getElementById("noBtn");
let message = document.getElementById("message");
let finalScreen = document.getElementById("finalScreen");
let sticker = document.getElementById("sticker");

let yesSize = 18;

let noTexts = [
  "No 💔",
  "Are you sure? 🥺",
  "Really sure? 😢",
  "Think again... 💭",
  "Last chance 😭",
  "Pleaseee 🥹",
  "Don't break my heart 💔"
];

let index = 0;

// NO button behavior
noBtn.addEventListener("click", () => {
  yesSize += 10;
  yesBtn.style.fontSize = yesSize + "px";
  yesBtn.style.padding = (yesSize / 2) + "px";

  noBtn.textContent = noTexts[index];
  index = (index + 1) % noTexts.length;
});

// YES button
yesBtn.addEventListener("click", () => {
  finalScreen.classList.remove("hidden");
});

// 💖 movable sticker
let isDragging = false;
let offsetX, offsetY;

sticker.addEventListener("mousedown", startDrag);
sticker.addEventListener("touchstart", startDrag);

function startDrag(e) {
  isDragging = true;

  let rect = sticker.getBoundingClientRect();
  let clientX = e.touches ? e.touches[0].clientX : e.clientX;
  let clientY = e.touches ? e.touches[0].clientY : e.clientY;

  offsetX = clientX - rect.left;
  offsetY = clientY - rect.top;
}

document.addEventListener("mousemove", moveSticker);
document.addEventListener("touchmove", moveSticker);

function moveSticker(e) {
  if (!isDragging) return;

  let clientX = e.touches ? e.touches[0].clientX : e.clientX;
  let clientY = e.touches ? e.touches[0].clientY : e.clientY;

  sticker.style.position = "absolute";
  sticker.style.left = (clientX - offsetX) + "px";
  sticker.style.top = (clientY - offsetY) + "px";
}

document.addEventListener("mouseup", () => isDragging = false);
document.addEventListener("touchend", () => isDragging = false);