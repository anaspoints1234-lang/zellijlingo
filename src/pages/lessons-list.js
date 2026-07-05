import { LESSONS } from '../data/lessons.js';
import { isLessonComplete } from '../utils/storage.js';
import { renderQuiz } from './lesson.js';
import { renderHomePage } from './home.js';

export function renderLessonsList(langCode, langName) {
  const app = document.getElementById('app');
  const lessons = LESSONS[langCode] || [];

  app.innerHTML = `
    <header class="app-header">
      <button id="back-btn" class="back-btn">→</button>
      <h1>${langName}</h1>
      <div></div>
    </header>
    <section class="lessons-list">
      ${lessons.map((lesson, index) => `
        <button class="lesson-item ${isLessonComplete(langCode, lesson.id) ? 'completed' : ''}" data-index="${index}">
          <span class="lesson-number">${index + 1}</span>
          <span class="lesson-title">${lesson.title}</span>
          <span class="lesson-status">${isLessonComplete(langCode, lesson.id) ? '✅' : '▶'}</span>
        </button>
      `).join('')}
    </section>
  `;

  document.getElementById('back-btn').addEventListener('click', () => renderHomePage());

  document.querySelectorAll('.lesson-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.index, 10);
      renderQuiz(langCode, langName, lessons[index]);
    });
  });
}
