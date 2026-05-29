/**
 * Точка входа — инициализация модулей платформы ParamIneq.
 */
import { initTheme } from './modules/ui/theme.js';
import { initNavigation } from './modules/ui/navigation.js';
import { initHeroCanvas } from './modules/ui/hero-animation.js';
import { renderTheory } from './modules/ui/theory.js';
import { initVisualizer } from './modules/ui/visualizer.js';
import { initTasks } from './modules/ui/tasks.js';
import { initPractice } from './modules/ui/practice.js';

function showBootError(message) {
  const banner = document.createElement('div');
  banner.className = 'boot-error glass';
  banner.setAttribute('role', 'alert');
  banner.innerHTML = `<strong>Не удалось загрузить приложение.</strong><p>${message}</p><p>Откройте сайт через локальный сервер: <code>npx serve .</code> в папке проекта, затем перейдите по адресу <code>http://localhost:3000</code>.</p>`;
  document.body.prepend(banner);
}

function bootstrap() {
  try {
    initTheme();
    initNavigation();
    initHeroCanvas();
    renderTheory();
    initVisualizer();
    initTasks();
    initPractice();
  } catch (err) {
    console.error(err);
    showBootError(err.message || String(err));
    return;
  }

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
