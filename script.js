// Efek hati
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (Math.random() * 20 + 18) + "px";
  heart.style.animationDuration = (Math.random() * 4 + 3) + "s";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}
setInterval(createHeart, 300);

// Efek confetti
function createConfetti() {
  const confetti = document.createElement("div");
  confetti.classList.add("confetti");
  confetti.style.left = Math.random() * 100 + "vw";
  confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 90%, 65%)`;
  confetti.style.animationDuration = (Math.random() * 3 + 2) + "s";
  document.body.appendChild(confetti);
  setTimeout(() => confetti.remove(), 5000);
}
setInterval(createConfetti, 200);

// Efek sparkle
function createSparkle() {
  const sparkle = document.createElement("div");
  sparkle.classList.add("sparkle");
  sparkle.style.left = Math.random() * 100 + "vw";
  sparkle.style.animationDuration = (Math.random() * 3 + 2) + "s";
  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 4000);
}
setInterval(createSparkle, 150);

// Teks utama (typing effect)
const text = "Aku sadar aku telah membuat kesalahan...\nAku benar-benar menyesal dan ingin memperbaikinya.\nTolong beri aku kesempatan lagi";
let index = 0;
function typeEffect() {
  if (index < text.length) {
    const typingEl = document.getElementById("typing");
    typingEl.innerHTML += text.charAt(index) === "\n" ? "<br>" : text.charAt(index);
    index++;
    setTimeout(typeEffect, 45);
  }
}
window.onload = typeEffect;

// Tes permintaan maaf (slider text)
const testMessages = [
  "🙏 Aku sungguh minta maaf bila sikapku melukai hatimu.",
  "💌 Maafkan aku, aku janji akan lebih baik lagi.",
  "🌹 Aku udh membuat surat permintaan maaf ini selama 3 jam.",
  "✨ Aku mungkin tak sempurna, tapi aku benar-benar tulus meminta maaf.",
];
let testIndex = 0;
function showTestMessage() {
  document.getElementById("testText").textContent = testMessages[testIndex];
  testIndex = (testIndex + 1) % testMessages.length;
}
setInterval(showTestMessage, 4000);
showTestMessage();

// Kirim WA
document.getElementById('sendWaBtn').addEventListener('click', () => {
  const message = document.getElementById('waMessage').value.trim();
  if (!message) {
    alert("Tolong tulis ucapan balasan terlebih dahulu.");
    return;
  }
  const phoneNumber = "6283112473602"; // ganti nomor tujuan
  const encodedMessage = encodeURIComponent(message);
  const waUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  window.open(waUrl, '_blank');
});
