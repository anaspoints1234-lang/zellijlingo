const POINTS_KEY = 'zellijlingo_points';
const PROGRESS_KEY = 'zellijlingo_progress';

export function getPoints() {
  return parseInt(localStorage.getItem(POINTS_KEY) || '0', 10);
}

export function addPoints(amount) {
  const current = getPoints();
  const updated = current + amount;
  localStorage.setItem(POINTS_KEY, updated.toString());
  return updated;
}

export function getProgress() {
  const raw = localStorage.getItem(PROGRESS_KEY);
  return raw ? JSON.parse(raw) : {};
}

export function markLessonComplete(langCode, lessonId, score) {
  const progress = getProgress();
  if (!progress[langCode]) progress[langCode] = {};
  progress[langCode][lessonId] = { completed: true, score };
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

export function isLessonComplete(langCode, lessonId) {
  const progress = getProgress();
  return !!(progress[langCode] && progress[langCode][lessonId] && progress[langCode][lessonId].completed);
}
