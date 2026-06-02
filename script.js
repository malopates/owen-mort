const img = document.getElementById("img");
const counterDisplay = document.getElementById("counter");

const original = "image1.jpg";
const temp = "image2.jpg";

let busy = false;

let count = localStorage.getItem("clickCount");
count = count ? parseInt(count) : 0;


const oofSound = new Audio("bonk.mp3");

function updateCounter() {
  counterDisplay.textContent = `morts owenesques : ${count}`;
  localStorage.setItem("clickCount", count);
}

img.addEventListener("click", () => {
  if (busy) return;

  busy = true;


  oofSound.currentTime = 0; 
  oofSound.play();

  count++;
  updateCounter();

  img.src = temp;

  setTimeout(() => {
    img.src = original;
    busy = false;
  }, 3000);
});

updateCounter();