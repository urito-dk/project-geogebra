import { PRACTICE_QUESTIONS } from '../../data/practice.js';

const STORAGE_KEY = 'param-ineq-practice';

export function initPractice() {
  const list = document.getElementById('practice-list');
  const progressText = document.getElementById('progress-text');
  const progressFill = document.getElementById('progress-fill');
  if (!list) return;

  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');

  list.innerHTML = PRACTICE_QUESTIONS.map((q) => practiceItemHTML(q, saved[q.id])).join('');

  updateProgress();

  list.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-check]');
    if (!btn) return;

    const item = btn.closest('.practice-item');
    const qid = item.dataset.id;
    const selected = item.querySelector('input[name="' + qid + '"]:checked');
    const feedback = item.querySelector('.practice-feedback');

    if (!selected) {
      feedback.textContent = 'Выберите вариант ответа';
      return;
    }

    const correct = selected.dataset.correct === 'true';
    item.classList.remove('correct', 'incorrect');
    item.classList.add(correct ? 'correct' : 'incorrect');

    const q = PRACTICE_QUESTIONS.find((x) => x.id === qid);
    feedback.textContent = correct
      ? 'Верно! ' + stripLatex(q.explanation)
      : 'Неверно. ' + stripLatex(q.explanation);

    saved[qid] = correct;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    btn.disabled = true;
    updateProgress();

    if (window.MathJax?.typesetPromise) {
      MathJax.typesetPromise([item]).catch(() => {});
    }
  });

  function updateProgress() {
    const total = PRACTICE_QUESTIONS.length;
    const done = Object.values(saved).filter(Boolean).length;
    progressText.textContent = `${done} / ${total}`;
    progressFill.style.width = `${(done / total) * 100}%`;
  }

  if (window.MathJax?.typesetPromise) {
    MathJax.typesetPromise([list]).catch(() => {});
  }
}

function practiceItemHTML(q, wasCorrect) {
  const options = q.options
    .map(
      (o) => `
    <label>
      <input type="radio" name="${q.id}" value="${o.id}" data-correct="${o.correct}">
      <span>${o.text}</span>
    </label>
  `
    )
    .join('');

  const status = wasCorrect ? 'correct' : '';

  return `
    <div class="practice-item glass ${status}" data-id="${q.id}">
      <h4>${q.question}</h4>
      <div class="practice-options">${options}</div>
      <button type="button" class="btn-check" data-check>Проверить</button>
      <p class="practice-feedback"></p>
    </div>
  `;
}

function stripLatex(s) {
  return s.replace(/\$+/g, '').replace(/\\/g, '');
}
