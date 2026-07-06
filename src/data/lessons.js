const TOPICS = [
  { id: 'greetings', title: 'التحيات', ar: ['مرحباً', 'صباح الخير', 'مساء الخير', 'شكراً', 'من فضلك', 'وداعاً'] },
  { id: 'numbers', title: 'الأرقام', ar: ['واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'عشرة'] },
  { id: 'food', title: 'الطعام', ar: ['خبز', 'ماء', 'تفاحة', 'لحم', 'حليب', 'قهوة'] },
  { id: 'family', title: 'العائلة', ar: ['أب', 'أم', 'أخ', 'أخت', 'ابن', 'ابنة'] },
  { id: 'travel', title: 'السفر', ar: ['مطار', 'فندق', 'تذكرة', 'حقيبة', 'شارع', 'قطار'] },
];

const TRANSLATIONS = {
  en: {
    greetings: ['Hello', 'Good morning', 'Good evening', 'Thank you', 'Please', 'Goodbye'],
    numbers: ['One', 'Two', 'Three', 'Four', 'Five', 'Ten'],
    food: ['Bread', 'Water', 'Apple', 'Meat', 'Milk', 'Coffee'],
    family: ['Father', 'Mother', 'Brother', 'Sister', 'Son', 'Daughter'],
    travel: ['Airport', 'Hotel', 'Ticket', 'Bag', 'Street', 'Train'],
  },
  fr: {
    greetings: ['Bonjour', 'Bonjour', 'Bonsoir', 'Merci', "S'il vous plaît", 'Au revoir'],
    numbers: ['Un', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Dix'],
    food: ['Pain', 'Eau', 'Pomme', 'Viande', 'Lait', 'Café'],
    family: ['Père', 'Mère', 'Frère', 'Sœur', 'Fils', 'Fille'],
    travel: ['Aéroport', 'Hôtel', 'Billet', 'Sac', 'Rue', 'Train'],
  },
  es: {
    greetings: ['Hola', 'Buenos días', 'Buenas noches', 'Gracias', 'Por favor', 'Adiós'],
    numbers: ['Uno', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Diez'],
    food: ['Pan', 'Agua', 'Manzana', 'Carne', 'Leche', 'Café'],
    family: ['Padre', 'Madre', 'Hermano', 'Hermana', 'Hijo', 'Hija'],
    travel: ['Aeropuerto', 'Hotel', 'Billete', 'Bolsa', 'Calle', 'Tren'],
  },
  de: {
    greetings: ['Hallo', 'Guten Morgen', 'Guten Abend', 'Danke', 'Bitte', 'Auf Wiedersehen'],
    numbers: ['Eins', 'Zwei', 'Drei', 'Vier', 'Fünf', 'Zehn'],
    food: ['Brot', 'Wasser', 'Apfel', 'Fleisch', 'Milch', 'Kaffee'],
    family: ['Vater', 'Mutter', 'Bruder', 'Schwester', 'Sohn', 'Tochter'],
    travel: ['Flughafen', 'Hotel', 'Ticket', 'Tasche', 'Straße', 'Zug'],
  },
  it: {
    greetings: ['Ciao', 'Buongiorno', 'Buonasera', 'Grazie', 'Per favore', 'Arrivederci'],
    numbers: ['Uno', 'Due', 'Tre', 'Quattro', 'Cinque', 'Dieci'],
    food: ['Pane', 'Acqua', 'Mela', 'Carne', 'Latte', 'Caffè'],
    family: ['Padre', 'Madre', 'Fratello', 'Sorella', 'Figlio', 'Figlia'],
    travel: ['Aeroporto', 'Hotel', 'Biglietto', 'Borsa', 'Strada', 'Treno'],
  },
  ja: {
    greetings: ['こんにちは', 'おはよう', 'こんばんは', 'ありがとう', 'お願いします', 'さようなら'],
    numbers: ['一', '二', '三', '四', '五', '十'],
    food: ['パン', '水', 'りんご', '肉', '牛乳', 'コーヒー'],
    family: ['父', '母', '兄', '姉', '息子', '娘'],
    travel: ['空港', 'ホテル', 'チケット', 'バッグ', '通り', '電車'],
  },
  tr: {
    greetings: ['Merhaba', 'Günaydın', 'İyi akşamlar', 'Teşekkürler', 'Lütfen', 'Güle güle'],
    numbers: ['Bir', 'İki', 'Üç', 'Dört', 'Beş', 'On'],
    food: ['Ekmek', 'Su', 'Elma', 'Et', 'Süt', 'Kahve'],
    family: ['Baba', 'Anne', 'Erkek kardeş', 'Kız kardeş', 'Oğul', 'Kız'],
    travel: ['Havaalanı', 'Otel', 'Bilet', 'Çanta', 'Sokak', 'Tren'],
  },
  pt: {
    greetings: ['Olá', 'Bom dia', 'Boa noite', 'Obrigado', 'Por favor', 'Adeus'],
    numbers: ['Um', 'Dois', 'Três', 'Quatro', 'Cinco', 'Dez'],
    food: ['Pão', 'Água', 'Maçã', 'Carne', 'Leite', 'Café'],
    family: ['Pai', 'Mãe', 'Irmão', 'Irmã', 'Filho', 'Filha'],
    travel: ['Aeroporto', 'Hotel', 'Bilhete', 'Bolsa', 'Rua', 'Trem'],
  },
  ko: {
    greetings: ['안녕하세요', '좋은 아침', '안녕히 계세요', '감사합니다', '부탁합니다', '안녕히 가세요'],
    numbers: ['하나', '둘', '셋', '넷', '다섯', '열'],
    food: ['빵', '물', '사과', '고기', '우유', '커피'],
    family: ['아버지', '어머니', '형제', '자매', '아들', '딸'],
    travel: ['공항', '호텔', '티켓', '가방', '거리', '기차'],
  },
};

const LANG_NAMES = {
  en: 'الإنجليزية', fr: 'الفرنسية', es: 'الإسبانية', de: 'الألمانية',
  it: 'الإيطالية', ja: 'اليابانية', tr: 'التركية', pt: 'البرتغالية', ko: 'الكورية',
};

function buildOptions(words, correctIndex) {
  const correctWord = words[correctIndex];
  const distractors = words.filter((_, i) => i !== correctIndex);
  return { options: [distractors[0], correctWord, distractors[1], distractors[2]], correct: 1 };
}

function buildLesson(langCode, topic) {
  const words = TRANSLATIONS[langCode][topic.id];
  const questions = topic.ar.map((arWord, wIndex) => {
    const { options, correct } = buildOptions(words, wIndex);
    return {
      question: `كيف نقول "${arWord}" بـ${LANG_NAMES[langCode]}؟`,
      options,
      correct,
    };
  });
  return { id: `${langCode}-${topic.id}`, title: topic.title, questions };
}

export const LESSONS = {};

Object.keys(TRANSLATIONS).forEach((langCode) => {
  LESSONS[langCode] = TOPICS.map((topic) => buildLesson(langCode, topic));
});
