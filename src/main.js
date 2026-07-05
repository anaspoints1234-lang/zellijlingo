import './style.css';
import { renderSplashScreen } from './components/splash.js';
import { renderHomePage } from './pages/home.js';

renderSplashScreen(() => {
  renderHomePage();
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      console.error('فشل تسجيل Service Worker:', err);
    });
  });
}
