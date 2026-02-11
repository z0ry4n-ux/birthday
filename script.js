/* =========================
   Elements
========================= */
const title = document.querySelector(".title");
const message = document.querySelector(".message");
const music = document.getElementById("bgMusic");
const photos = document.querySelectorAll(".photo");


/* =========================
   Typing Effect
========================= */
const text = "Happy Birthday\nMegnah";
let i = 0;

function typing() {
  if(i < text.length){
    title.innerHTML += text.charAt(i) === "\n" ? "<br>" : text.charAt(i);
    i++;
    setTimeout(typing, 60);
  }
}

typing();


/* =========================
   Auto Reveal (No Scroll)
========================= */

// Reveal photos one by one
setTimeout(() => {
  photos.forEach((photo, index) => {
    setTimeout(() => {
      photo.classList.add("show");
    }, index * 300);
  });
}, 1500);

// Reveal message after photos
setTimeout(() => {
  if(message){
    message.classList.add("show");
  }
}, 3000);


/* =========================
   Floating Particles
========================= */
const container = document.querySelector(".container");
const particleWrapper = document.createElement("div");
particleWrapper.classList.add("particles");
container.appendChild(particleWrapper);

for(let i = 0; i < 25; i++){
  const span = document.createElement("span");
  span.style.left = Math.random() * 100 + "vw";
  span.style.animationDuration = (8 + Math.random() * 6) + "s";
  span.style.animationDelay = Math.random() * 5 + "s";
  particleWrapper.appendChild(span);
}


/* =========================
   Music Auto-Play on First Interaction
========================= */
if(music){
  let musicStarted = false;

  function startMusic(){
    if(!musicStarted){
      music.volume = 0.5;
      music.play().catch(err => console.log("Playback blocked:", err));
      musicStarted = true;
    }
  }

  // Play music on first click or tap
  window.addEventListener("click", startMusic, { once: true });
  window.addEventListener("touchstart", startMusic, { once: true });
}
