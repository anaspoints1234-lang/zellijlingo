export function triggerTabourida() {
  const overlay = document.createElement('div');
  overlay.className = 'tabourida-overlay';
  overlay.innerHTML = `<div class="tabourida-text">🎊 وضع التبوريدة! 🎊</div>`;

  for (let i = 0; i < 20; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti-piece';
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.animationDelay = Math.random() * 0.5 + 's';
    confetti.style.background = i % 2 === 0 ? '#ff2ea6' : '#2ee8ff';
    overlay.appendChild(confetti);
  }

  document.body.appendChild(overlay);
  setTimeout(() => overlay.remove(), 2500);
}
