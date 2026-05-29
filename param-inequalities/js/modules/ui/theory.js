import { THEORY_SECTIONS, THEORY_CARDS } from '../../data/theory.js';

export function renderTheory() {
  const grid = document.getElementById('theory-grid');
  if (!grid) return;

  const sectionsHtml = THEORY_SECTIONS.map((sec) => {
    const listHtml = sec.list
      ? `<ul class="theory-list">${sec.list.map((item) => `<li>${item}</li>`).join('')}</ul>`
      : '';
    const paragraphs = sec.paragraphs.map((p) => `<p>${p}</p>`).join('');
    return `
      <article class="theory-block glass" id="theory-${sec.id}">
        <h3 class="theory-block-title">${sec.title}</h3>
        <div class="theory-block-body">${paragraphs}${listHtml}</div>
      </article>
    `;
  }).join('');

  const cardsHtml = THEORY_CARDS.map(
    (card) => `
    <article class="theory-card glass">
      <h3>${card.title}</h3>
      <p>${card.text}</p>
      <div class="formula-box">\\[${card.formula}\\]</div>
      <span class="example-tag">${card.example}</span>
    </article>
  `
  ).join('');

  grid.innerHTML = `
    <div class="theory-sections">${sectionsHtml}</div>
    <div class="theory-cards-wrap">
      <h3 class="theory-subheading">Методы и опоры</h3>
      <div class="theory-cards-grid">${cardsHtml}</div>
    </div>
  `;

  if (window.MathJax?.typesetPromise) {
    MathJax.typesetPromise([grid]).catch(() => {});
  }
}
