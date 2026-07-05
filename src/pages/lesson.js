import { addPoints, markLessonComplete } from '../utils/storage.js';
import { renderLessonsList } from './lessons-list.js';
import { triggerTabourida } from '../game/tabourida-mode.js';

export function renderQuiz(langCode, langName, lesson) {
  const app = document.getElementById('app');
  let currentQ = 0;
  let score = 0;

  function renderQuestion() {
    const q = lesson.questions[currentQ];
    app.innerHTML = `
      <header class="app-header">
        <button id="exit-btn" class="back-btn">✕</button>
        <h1>${lesson.title}</h1>
        <div class="progress-text">${currentQ + 1}/${lesson.questions.length}</div>
      </header>
      <div class="quiz-progress-bar">
        <div class="quiz-progress-fill" style="width:${(currentQ / lesson.questions.length) * 100}%"></div>
      </div>
      <section class="quiz-body">
        <h2 class="quiz-question">${q.question}</h2>
        <div class="options-grid" id="options-grid">
          ${q.options.map((opt, i) => `
            <button class="option-btn" data-index="${i}">${opt}</button>
          `).join('')}
        </div>
      </section>
    `;

    document.getElementById('exit-btn').addEventListener('click', () => renderLessonsList(langCode, langName));

    document.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => handleAnswer(btn, q));
    });
  }

  function handleAnswer(btn, q) {
    const selectedIndex = parseInt(btn.dataset.index, 10);
    const allBtns = document.querySelectorAll('.option-btn');
    allBtns.forEach((b) => (b.disabled = true));

    if (selectedIndex === q.correct) {
      btn.classList.add('correct-answer');
      score++;
    } else {
      btn.classList.add('wrong-answer');
      allBtns[q.correct].classList.add('correct-answer');
    }

    setTimeout(() => {
      currentQ++;
      if (currentQ < lesson.questions.length) {
        renderQuestion();
      } else {
        finishLesson();
      }
    }, 1000);
  }

  function finishLesson() {
    const earnedPoints = score * 10;
    addPoints(earnedPoints);
    markLessonComplete(langCode, lesson.id, score);
    const isPerfect = score === lesson.questions.length;

    app.innerHTML = `
      <div class="result-screen">
        <h1>${isPerfect ? '🎉 ممتاز!' : 'أحسنت!'}</h1>
        <p class="result-score">${score} / ${lesson.questions.length} إجابات صحيحة</p>
        <p class="result-points">+${earnedPoints} نقطة ⭐</p>
        <button id="continue-btn" class="continue-btn">استمر</button>
      </div>
    `;

    document.getElementById('continue-btn').addEventListener('click', () => {
      renderLessonsList(langCode, langName);
    });

    if (isPerfect) {
      triggerTabourida();
    }
  }

  renderQuestion();
}
