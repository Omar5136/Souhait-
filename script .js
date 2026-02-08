/* 💌 Texte machine à écrire */
const text = "Coucou ! Tu es une vraie étoile, toujours là pour illuminer mes journées avec ta bonne humeur. Ne change rien, c'est un plaisir de t'avoir comme pote. Bonne journée à toi ! 😘";

let index = 0;

function showMessage() {
  const messageElement = document.getElementById("message");
  messageElement.innerHTML = "";
  index = 0;

  function typeWriter() {
    if (index < text.length) {
      messageElement.innerHTML += text.charAt(index);
      index++;
      setTimeout(typeWriter, 40);
    }
  }

  typeWriter();
}

/* ❤️ Gestion des cœurs (max 3) */
let heartCount = 0;
const maxHearts = 3;

function createHeart() {

  if (heartCount >= maxHearts) return; // Bloque à 3

  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 10 + "px";
  heart.style.animationDuration = Math.random() * 3 + 2 + "s";

  document.querySelector(".hearts").appendChild(heart);

  heartCount++;

  /* Supprime le cœur après chute */
  setTimeout(() => {
    heart.remove();
    heartCount--;
  }, 5000);
}

/* Génère les cœurs (mais limité à 3 visibles) */
setInterval(createHeart, 800);