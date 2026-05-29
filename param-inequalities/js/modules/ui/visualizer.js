import { VISUALIZER_PRESETS } from '../../data/presets.js';
import { InequalityPlotter } from '../canvas/plotter.js';
import { buildSteps } from '../math/step-solver.js';

export function initVisualizer() {
  const select = document.getElementById('viz-preset');
  const slider = document.getElementById('param-slider');
  const output = document.getElementById('param-value');
  const stepsList = document.getElementById('steps-list');
  const legend = document.getElementById('viz-legend');
  const canvas = document.getElementById('graph-canvas');

  if (!select || !slider || !canvas) return;

  VISUALIZER_PRESETS.forEach((p, i) => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = p.label;
    if (i === 0) opt.selected = true;
    select.appendChild(opt);
  });

  const plotter = new InequalityPlotter(canvas);
  let preset = VISUALIZER_PRESETS[0];
  let animFrame = null;
  let targetValue = preset.default;
  let displayValue = preset.default;

  function applyPreset(id) {
    preset = VISUALIZER_PRESETS.find((p) => p.id === id) || VISUALIZER_PRESETS[0];
    slider.min = preset.min;
    slider.max = preset.max;
    slider.step = preset.step;
    targetValue = preset.default;
    displayValue = preset.default;
    slider.value = preset.default;
    output.textContent = preset.default;
    legend.innerHTML = `
      <p><span class="legend-dot" style="background:var(--graph-curve)"></span>График $f(x)$</p>
      <p><span class="legend-dot" style="background:var(--graph-positive)"></span>Область решения</p>
      <p><span class="legend-dot" style="background:var(--accent)"></span>Корни на оси $Ox$</p>
      <p style="margin-top:8px;font-size:0.78rem">${preset.description}</p>
    `;
    render();
  }

  function render() {
    plotter.render(preset, displayValue);
    const steps = buildSteps(preset, displayValue);
    stepsList.innerHTML = steps
      .map(
        (s) => `
      <li>
        ${s.text}
        ${s.math ? `<div class="step-math">\\(${s.math}\\)</div>` : ''}
      </li>
    `
      )
      .join('');

    if (window.MathJax?.typesetPromise) {
      MathJax.typesetPromise([stepsList]).catch(() => {});
    }
  }

  function animateToValue() {
    const diff = targetValue - displayValue;
    if (Math.abs(diff) < 0.02) {
      displayValue = targetValue;
      render();
      return;
    }
    displayValue += diff * 0.18;
    render();
    animFrame = requestAnimationFrame(animateToValue);
  }

  select.addEventListener('change', () => applyPreset(select.value));

  slider.addEventListener('input', () => {
    targetValue = parseFloat(slider.value);
    output.textContent = targetValue.toFixed(2).replace(/\.?0+$/, '');
    cancelAnimationFrame(animFrame);
    animateToValue();
  });

  window.addEventListener('themechange', () => render());
  window.addEventListener('resize', () => render());

  applyPreset(preset.id);
}
