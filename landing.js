/* =========================
   COUNTDOWN TIMER
========================= */
const countdown = document.getElementById("countdown");
const targetDate = new Date("Feb 15, 2026 00:00:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const distance = targetDate - now;

  const days = Math.floor(distance / (1000*60*60*24));
  const hours = Math.floor((distance % (1000*60*60*24)) / (1000*60*60));
  const minutes = Math.floor((distance % (1000*60*60)) / (1000*60));
  const seconds = Math.floor((distance % (1000*60)) / 1000);

  countdown.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
}, 1000);


/* =========================
   HEART + MUSIC + PARTICLES
========================= */
const heart = document.getElementById("heartBtn");
const landing = document.getElementById("landingPage");
const mainPage = "index.html"; // your birthday page
const music = document.getElementById("bgMusic");

// Auto start music on first user interaction
let musicStarted = false;
function startMusic(){
  if(!musicStarted){
    music.volume = 0.5;
    music.play().catch(()=>{}); // prevent errors
    musicStarted = true;
  }
}
window.addEventListener("click", startMusic);
window.addEventListener("touchstart", startMusic);

// Optional: sync heart glow with BPM after music starts
const bpm = 60; // adjust to heartbeat track
const interval = (60 / bpm) * 1000;
setInterval(() => {
  if(musicStarted){
    heart.classList.add("heart-glow");
    setTimeout(() => heart.classList.remove("heart-glow"), interval/2);
  }
}, interval);

// On heart click → scatter particles + redirect
heart.addEventListener("click", () => {
  const rect = heart.getBoundingClientRect();
  const centerX = rect.left + rect.width/2;
  const centerY = rect.top + rect.height/2;

  // Remove heart visually
  heart.style.opacity = 0;

  // Generate particles
  for(let i=0;i<40;i++){
    const particle = document.createElement("div");
    particle.classList.add("heart-particle");

    const angle = Math.random()*2*Math.PI;
    const radius = 50 + Math.random()*80;
    const x = Math.cos(angle)*radius + "px";
    const y = Math.sin(angle)*radius + "px";

    particle.style.left = centerX + "px";
    particle.style.top = centerY + "px";
    particle.style.setProperty("--x", x);
    particle.style.setProperty("--y", y);

    document.body.appendChild(particle);

    setTimeout(() => particle.remove(), 1600);
  }

  // Fade out landing page and redirect
  landing.style.transition = "opacity 0.8s ease";
  landing.style.opacity = 0;

  setTimeout(() => {
    window.location.href = mainPage;
  }, 800);
});
