/**
 * Анимированный фон hero: сетка и синусоиды/парабола.
 */
export function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let t = 0;
  let rafId;

  function resize() {
    canvas.width = canvas.offsetWidth * devicePixelRatio;
    canvas.height = canvas.offsetHeight * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }

  function draw() {
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();

    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(79, 70, 229, 0.06)';
    ctx.lineWidth = 1;
    const step = 40;
    for (let x = 0; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    ctx.lineWidth = 2;
    ctx.strokeStyle = accent || '#4f46e5';
    ctx.globalAlpha = 0.35;

    ctx.beginPath();
    for (let x = 0; x < w; x++) {
      const nx = (x / w) * 12 - 6;
      const y = h / 2 + 60 * Math.sin(nx + t) + 30 * Math.cos(nx * 0.5 - t * 0.7);
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.strokeStyle = '#7c3aed';
    ctx.beginPath();
    for (let x = 0; x < w; x++) {
      const nx = (x / w) * 8 - 4;
      const y = h * 0.65 + 0.08 * (nx * nx - 2) * h * 0.15 * Math.sin(t * 0.3);
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.globalAlpha = 1;
    t += 0.02;
    rafId = requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('themechange', () => {});
  draw();

  return () => cancelAnimationFrame(rafId);
}
