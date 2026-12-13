export const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// filter by category -> shuffle questions -> shuffle each question's options
export const buildQuestions = (all, category) =>
  shuffle(all.filter((q) => q.category === category)).map((q) => {
    const choices = shuffle(q.options.map((text, i) => ({ text, correct: i === q.answer })));
    return {
      ...q,
      options: choices.map((c) => c.text),
      answer: choices.findIndex((c) => c.correct),
    };
  });

export const computeScore = (questions, answers) =>
  answers.reduce((sum, a, i) => sum + (questions[i] && a.selected === questions[i].answer ? 1 : 0), 0);

const KEY = "quizblitz-best";

export const readBest = (category) => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}")[category] ?? null;
  } catch {
    return null;
  }
};

export const saveBest = (category, percent) => {
  try {
    const all = JSON.parse(localStorage.getItem(KEY) || "{}");
    if (percent > (all[category] ?? -1)) {
      all[category] = percent;
      localStorage.setItem(KEY, JSON.stringify(all));
    }
  } catch {
    /* ignore */
  }
};
