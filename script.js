// Récupère les éléments HTML utilisés
const canvas = document.getElementById('captchaCanvas');
const ctx = canvas.getContext('2d');
const refreshBtn = document.getElementById('refreshBtn');
const verifyBtn = document.getElementById('verifyBtn');
const captchaInput = document.getElementById('captchaInput');
const message = document.getElementById('message');

// Stocke le CAPTCHA correct actuel

let currentCaptcha = '';

// Caractères autorisés pour le CAPTCHA
const characters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

// Retourne un nombre aléatoire entre min et max
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Dessine l’image du CAPTCHA sur le canvas
function drawCaptcha(text) {
  const width = canvas.width;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#eef4ff';
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < 20; i++) {
    ctx.strokeStyle = `rgba(${randomInt(120, 200)}, ${randomInt(120, 200)}, ${randomInt(120, 200)}, 0.24)`;
    ctx.beginPath();
    ctx.moveTo(randomInt(0, width), randomInt(0, height));
    ctx.lineTo(randomInt(0, width), randomInt(0, height));
    ctx.stroke();
  }

  for (let i = 0; i < 35; i++) {
    ctx.fillStyle = `rgba(${randomInt(120, 200)}, ${randomInt(120, 200)}, ${randomInt(120, 200)}, 0.16)`;
    ctx.beginPath();
    ctx.arc(randomInt(0, width), randomInt(0, height), randomInt(1, 3), 0, Math.PI * 2);
    ctx.fill();
  }

  const charCount = text.length;
  text.split('').forEach((char, index) => {
    const fontSize = randomInt(28, 38);
    const angle = (Math.random() - 0.5) * 0.35;
    ctx.font = `${fontSize}px Arial`;
    ctx.fillStyle = `rgba(${randomInt(30, 70)}, ${randomInt(50, 110)}, ${randomInt(90, 150)}, 0.92)`;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const x = 20 + index * 32 + randomInt(-4, 4);
    const y = 46 + randomInt(-8, 8);
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillText(char, 0, 0);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  });
}

// Crée un nouveau CAPTCHA aléatoire de 6 caractères
function generateCaptcha() {
  currentCaptcha = Array.from({ length: 6 }, () => characters[randomInt(0, characters.length - 1)]).join('');
  drawCaptcha(currentCaptcha);
}

// Affiche un message sous la zone de saisie
function showMessage(text, type) {
  message.textContent = text;
  message.className = `message ${type}`;
}

// Bouton Refresh : vide le champ et génère un nouveau CAPTCHA
refreshBtn.addEventListener('click', () => {
  captchaInput.value = '';
  showMessage('', '');
  generateCaptcha();
});

// Bouton Verify : vérifie si le texte saisi correspond au CAPTCHA
verifyBtn.addEventListener('click', () => {
  const typed = captchaInput.value.trim().toUpperCase();
  if (!typed) {
    showMessage('Please enter the CAPTCHA text.', 'error');
    return;
  }

  if (typed === currentCaptcha) {
    showMessage('CAPTCHA passed! ✔️', 'success');
  } else {
    showMessage('CAPTCHA does not match. Try again.', 'error');
  }
});

// Génère le premier CAPTCHA au chargement de la page
generateCaptcha();
