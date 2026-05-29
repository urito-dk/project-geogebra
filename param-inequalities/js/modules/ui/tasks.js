import { TASKS } from '../../data/tasks.js';

const DIFF_LABELS = {
  easy: 'Базовый',
  medium: 'Средний',
  hard: 'Продвинутый',
};

export function initTasks() {
  const grid = document.getElementById('tasks-grid');
  const filters = document.querySelectorAll('.filter-btn');
  if (!grid) return;

  grid.innerHTML = TASKS.map((task) => taskCardHTML(task)).join('');

  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      filters.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const diff = btn.dataset.difficulty;
      grid.querySelectorAll('.task-card').forEach((card) => {
        const match = diff === 'all' || card.dataset.difficulty === diff;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-show-solution]');
    if (!btn) return;
    const card = btn.closest('.task-card');
    const sol = card.querySelector('.task-solution');
    const open = sol.classList.toggle('open');
    btn.textContent = open ? 'Скрыть решение' : 'Показать решение';
    if (open && window.MathJax?.typesetPromise) {
      MathJax.typesetPromise([sol]).catch(() => {});
    }
  });

  if (window.MathJax?.typesetPromise) {
    MathJax.typesetPromise([grid]).catch(() => {});
  }
}

function taskCardHTML(task) {
  const steps = task.steps.map((s) => `<li>${s}</li>`).join('');

  return `
    <article class="task-card glass" data-difficulty="${task.difficulty}">
      <div class="task-meta">
        <span class="task-num">§${task.section} · Пример ${task.id}</span>
        <span class="difficulty difficulty-${task.difficulty}">${DIFF_LABELS[task.difficulty]}</span>
      </div>
      <h3>${task.title}</h3>
      <div class="task-statement">${task.statement}</div>
      <button type="button" class="btn-outline" data-show-solution>Показать решение</button>
      <div class="task-solution">
        <p><strong>Ответ:</strong> ${task.answer}</p>
        <ol>${steps}</ol>
      </div>
    </article>
  `;
}
