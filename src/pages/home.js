import { getPoints } from '../utils/storage.js';
import { renderLessonsList } from './lessons-list.js';

const LANGUAGES = [
  { code: 'en', name: 'الإنجليزية', flag: '🇬🇧' },
  { code: 'fr', name: 'الفرنسية', flag: '🇫🇷' },
  { code: 'es', name: 'الإسبانية', flag: '🇪🇸' },
  { code: 'de', name: 'الألمانية', flag: '🇩🇪' },
  { code: 'it', name: 'الإيطالية', flag: '🇮🇹' },
  { code: 'ja', name: 'اليابانية', flag: '🇯🇵' },
  { code: 'tr', name: 'التركية', flag: '🇹🇷' },
  { code: 'pt', name: 'البرتغالية', flag: '🇵🇹' },
  { code: 'ko', name: 'الكورية', flag: '🇰🇷' },
];

export function renderHomePage() {
  const app = document.getElementById('app');
  const points = getPoints();

  app.innerHTML = `
    <header class="app-header">
      <div class="logo-mini"></div>
      <h1>ZellijLingo</h1>
      <div class="points-badge">⭐ ${points} نقطة</div>
    </header>

    <section class="hero">
      <h2>اختر لغتك وابدأ رحلتك</h2>
      <p>تعلّم مجاناً بالكامل، بلا حدود، بلا اشتراكات</p>
    </section>

    <section class="lang-grid" id="lang-grid">
      ${LANGUAGES.map(lang => `
        <button class="lang-card" data-code="${lang.code}" data-name="${lang.name}">
          <span class="lang-flag">${lang.flag}</span>
          <span class="lang-name">${lang.name}</span>
        </button>
      `).join('')}
    </section>

    <div id="install-banner" class="install-banner hidden">
      <span>ثبّت التطبيق على هاتفك لتجربة أفضل</span>
      <button id="install-btn">تثبيت</button>
    </div>
  `;

  document.querySelectorAll('.lang-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      renderLessonsList(btn.dataset.code, btn.dataset.name);
    });
  });

  setupInstallPrompt();
}

function setupInstallPrompt() {
  let deferredPrompt;
  const banner = document.getElementById('install-banner');
  const installBtn = document.getElementById('install-btn');

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    banner.classList.remove('hidden');
  });

  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    banner.classList.add('hidden');
    deferredPrompt = null;
  });
}
