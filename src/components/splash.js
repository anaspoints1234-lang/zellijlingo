export function renderSplashScreen(onFinish) {
  const splash = document.createElement('div');
  splash.id = 'zellij-splash';
  splash.innerHTML = `
    <div class="zellij-container">
      ${generateZellijTiles(8)}
      <h1 class="splash-title">ZellijLingo</h1>
    </div>
  `;
  document.body.appendChild(splash);

  setTimeout(() => {
    splash.classList.add('splash-exit');
    setTimeout(() => {
      splash.remove();
      if (typeof onFinish === 'function') onFinish();
    }, 800);
  }, 2200);
}

function generateZellijTiles(count) {
  let tiles = '';
  for (let i = 0; i < count; i++) {
    const delay = (i * 0.08).toFixed(2);
    tiles += `<div class="zellij-tile tile-${i}" style="animation-delay:${delay}s"></div>`;
  }
  return tiles;
}
