const settings = {
  friendName: "MAHI",
  senderName: "Your GOLA",
  letterMessage: "Some people make life a little more beautiful just by being in it, and you're one of them. Thank you for all the laughter, crazy moments and memories we've shared. I hope you always keep smiling and chasing everything you've ever dreamed of. You deserve all the happiness in the world. Happy Birthday! ♡"
};

document.title = `Happy Birthday, ${settings.friendName}!`;
document.getElementById("friendNameHero").textContent = settings.friendName;
document.getElementById("friendNameFinal").textContent = settings.friendName;
document.getElementById("senderName").textContent = settings.senderName;
document.getElementById("letterText").textContent = settings.letterMessage;

document.querySelectorAll("[data-scroll]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(button.dataset.scroll).scrollIntoView({ behavior: "smooth" });
  });
});

// Gentle floating hearts; no flower or cake-cutting animation.
const heartLayer = document.querySelector(".ambient-hearts");
function makeHeart() {
  const heart = document.createElement("span");
  heart.className = "ambient-heart";
  heart.textContent = Math.random() > 0.5 ? "♡" : "✧";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${12 + Math.random() * 15}px`;
  heart.style.animationDuration = `${8 + Math.random() * 7}s`;
  heartLayer.appendChild(heart);
  setTimeout(() => heart.remove(), 16000);
}
setInterval(makeHeart, 1400);

// Optional background music: put a file named music.mp3 beside index.html.
const audio = document.getElementById("backgroundMusic");
audio.src = "hello.mpeg";
const musicToggle = document.getElementById("musicToggle");
let musicPlaying = false;
musicToggle.addEventListener("click", async () => {
  if (!musicPlaying) {
    try {
      await audio.play();
      musicPlaying = true;
      musicToggle.innerHTML = '♫ <span>Music on</span>';
    } catch (error) {
      musicToggle.innerHTML = '♫ <span>Add music.mp3</span>';
    }
  } else {
    audio.pause();
    musicPlaying = false;
    musicToggle.innerHTML = '♫ <span>Music off</span>';
  }
});
