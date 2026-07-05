const WORDS = {
  en: ['Hello', 'Thank you', 'Yes', 'No', 'Goodbye', 'Please', 'Water', 'Friend'],
  fr: ['Bonjour', 'Merci', 'Oui', 'Non', 'Au revoir', "S'il vous plaît", 'Eau', 'Ami'],
  es: ['Hola', 'Gracias', 'Sí', 'No', 'Adiós', 'Por favor', 'Agua', 'Amigo'],
  de: ['Hallo', 'Danke', 'Ja', 'Nein', 'Auf Wiedersehen', 'Bitte', 'Wasser', 'Freund'],
  it: ['Ciao', 'Grazie', 'Sì', 'No', 'Arrivederci', 'Per favore', 'Acqua', 'Amico'],
  ja: ['こんにちは', 'ありがとう', 'はい', 'いいえ', 'さようなら', 'お願いします', '水', '友達'],
  tr: ['Merhaba', 'Teşekkürler', 'Evet', 'Hayır', 'Güle güle', 'Lütfen', 'Su', 'Arkadaş'],
};

const ARABIC = ['مرحباً', 'شكراً', 'نعم', 'لا', 'وداعاً', 'من فضلك', 'ماء', 'صديق'];

const LANG_NAMES = {
  en: 'الإنجليزية',
  fr: 'الفرنسية',
  es: 'الإسبانية',
  de: 'الألمانية',
  it: 'الإيطالية',
  ja: 'اليابانية',
  tr: 'التركية',
};

function buildOptions(words, correctIndex) {
  const correctWord = words[correctIndex];
  const distractors = words.filter((_, i) => i !== correctIndex);
  const finalOptions = [distractors[0], correctWord, distractors[1], distractors[2]];
  return { options: finalOptions, correct: 1 };
}

function buildLesson(langCode, id, title, wordIndices) {
  const words = WORDS[langCode];
  const questions = wordIndices.map((wIndex) => {
    const { options, correct } = buildOptions(words, wIndex);
    return {
      question: `كيف نقول "${ARABIC[wIndex]}" بـ${LANG_NAMES[langCode]}؟`,
      options,
      correct,
    };
  });
  return { id, title, questions };
}

export const LESSONS = {};

Object.keys(WORDS).forEach((langCode) => {
  LESSONS[langCode] = [
    buildLesson(langCode, `${langCode}-1`, 'الأساسيات 1', [0, 1, 2, 3]),
    buildLesson(langCode, `${langCode}-2`, 'الأساسيات 2', [4, 5, 6, 7]),
  ];
});
