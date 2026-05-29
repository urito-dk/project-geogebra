/**
 * Главный скрипт — без ES-модулей, работает при открытии index.html напрямую.
 */
(function () {
  var D = window.ParamIneq;
  var M = window.PIMath;

  function typeset(el) {
    if (window.MathJax && MathJax.typesetPromise) {
      MathJax.typesetPromise(el ? [el] : undefined).catch(function () {});
    }
  }

  function initTheme() {
    var key = 'param-ineq-theme';
    var saved = localStorage.getItem(key);
    var theme = saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
    var btn = document.querySelector('.theme-toggle');
    if (!btn) return;
    btn.onclick = function () {
      var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      localStorage.setItem(key, next);
      window.dispatchEvent(new Event('themechange'));
    };
  }

  function initNav() {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.querySelector('.site-nav');
    if (toggle && nav) {
      toggle.onclick = function () {
        var open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      };
      nav.querySelectorAll('a').forEach(function (a) {
        a.onclick = function () {
          nav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        };
      });
    }
  }

  function initHero() {
    var canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var t = 0;
    function resize() {
      canvas.width = canvas.offsetWidth * (devicePixelRatio || 1);
      canvas.height = canvas.offsetHeight * (devicePixelRatio || 1);
    }
    function draw() {
      var w = canvas.offsetWidth;
      var h = canvas.offsetHeight;
      if (w < 10) { requestAnimationFrame(draw); return; }
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(79,70,229,0.12)';
      for (var x = 0; x < w; x += 40) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (var y = 0; y < h; y += 40) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
      ctx.strokeStyle = '#4f46e5';
      ctx.globalAlpha = 0.35;
      ctx.beginPath();
      for (var i = 0; i < w; i++) {
        var nx = (i / w) * 12 - 6;
        var py = h / 2 + 50 * Math.sin(nx + t);
        if (i === 0) ctx.moveTo(i, py); else ctx.lineTo(i, py);
      }
      ctx.stroke();
      ctx.globalAlpha = 1;
      t += 0.02;
      requestAnimationFrame(draw);
    }
    resize();
    window.addEventListener('resize', resize);
    draw();
  }

  function renderTheory() {
    var grid = document.getElementById('theory-grid');
    if (!grid || !D) return;

    var html = '<div class="theory-sections">';
    D.THEORY_SECTIONS.forEach(function (sec) {
      html += '<article class="theory-block glass" id="theory-' + sec.id + '">';
      html += '<h3 class="theory-block-title">' + sec.title + '</h3><div class="theory-block-body">';
      (sec.paragraphs || []).forEach(function (p) { html += '<p>' + p + '</p>'; });
      if (sec.list) {
        html += '<ul class="theory-list">';
        sec.list.forEach(function (li) { html += '<li>' + li + '</li>'; });
        html += '</ul>';
      }
      (sec.paragraphsAfter || []).forEach(function (p) { html += '<p>' + p + '</p>'; });
      html += '</div></article>';
    });
    html += '</div><div class="theory-cards-wrap"><h3 class="theory-subheading">Методы и опоры</h3><div class="theory-cards-grid">';
    D.THEORY_CARDS.forEach(function (card) {
      html += '<article class="theory-card glass"><h3>' + card.title + '</h3><p>' + card.text + '</p>';
      html += '<div class="formula-box">\\[' + card.formula + '\\]</div>';
      html += '<span class="example-tag">' + card.example + '</span></article>';
    });
    html += '</div></div>';
    grid.innerHTML = html;
    typeset(grid);
  }

  function renderTasks() {
    var grid = document.getElementById('tasks-grid');
    if (!grid || !D) return;
    var labels = { easy: 'Базовый', medium: 'Средний', hard: 'Продвинутый' };
    grid.innerHTML = D.TASKS.map(function (t) {
      var steps = t.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('');
      return (
        '<article class="task-card glass" data-difficulty="' + t.difficulty + '">' +
        '<div class="task-meta"><span class="task-num">§' + t.section + ' · Пример ' + t.id + '</span>' +
        '<span class="difficulty difficulty-' + t.difficulty + '">' + labels[t.difficulty] + '</span></div>' +
        '<h3>' + t.title + '</h3><div class="task-statement">' + t.statement + '</div>' +
        '<button type="button" class="btn-outline" data-show-solution>Показать решение</button>' +
        '<div class="task-solution"><p><strong>Ответ:</strong> ' + t.answer + '</p><ol>' + steps + '</ol></div></article>'
      );
    }).join('');
    typeset(grid);

    document.querySelectorAll('.filter-btn').forEach(function (btn) {
      btn.onclick = function () {
        document.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var diff = btn.getAttribute('data-difficulty');
        grid.querySelectorAll('.task-card').forEach(function (card) {
          var show = diff === 'all' || card.getAttribute('data-difficulty') === diff;
          card.classList.toggle('hidden', !show);
        });
      };
    });

    grid.onclick = function (e) {
      var btn = e.target.closest('[data-show-solution]');
      if (!btn) return;
      var card = btn.closest('.task-card');
      var sol = card.querySelector('.task-solution');
      var open = sol.classList.toggle('open');
      btn.textContent = open ? 'Скрыть решение' : 'Показать решение';
      if (open) typeset(sol);
    };
  }

  function renderPractice() {
    var list = document.getElementById('practice-list');
    if (!list || !D) return;
    list.innerHTML = D.PRACTICE.map(function (q) {
      var opts = q.options.map(function (o) {
        return '<label><input type="radio" name="' + q.id + '" value="' + o.id + '" data-correct="' + o.correct + '"><span>' + o.text + '</span></label>';
      }).join('');
      return (
        '<div class="practice-item glass" data-id="' + q.id + '">' +
        '<h4>' + q.question + '</h4><div class="practice-options">' + opts + '</div>' +
        '<button type="button" class="btn-check" data-check>Проверить</button>' +
        '<p class="practice-feedback"></p></div>'
      );
    }).join('');
    typeset(list);

    function updateProgress() {
      var saved = JSON.parse(localStorage.getItem('param-ineq-practice') || '{}');
      var total = D.PRACTICE.length;
      var done = Object.keys(saved).filter(function (k) { return saved[k]; }).length;
      var pt = document.getElementById('progress-text');
      var pf = document.getElementById('progress-fill');
      if (pt) pt.textContent = done + ' / ' + total;
      if (pf) pf.style.width = (done / total * 100) + '%';
    }
    updateProgress();

    list.onclick = function (e) {
      var btn = e.target.closest('[data-check]');
      if (!btn) return;
      var item = btn.closest('.practice-item');
      var qid = item.getAttribute('data-id');
      var sel = item.querySelector('input[name="' + qid + '"]:checked');
      var fb = item.querySelector('.practice-feedback');
      if (!sel) { fb.textContent = 'Выберите вариант ответа'; return; }
      var ok = sel.getAttribute('data-correct') === 'true';
      var q = D.PRACTICE.find(function (x) { return x.id === qid; });
      item.classList.remove('correct', 'incorrect');
      item.classList.add(ok ? 'correct' : 'incorrect');
      fb.textContent = (ok ? 'Верно! ' : 'Неверно. ') + (q.explanation || '');
      var saved = JSON.parse(localStorage.getItem('param-ineq-practice') || '{}');
      saved[qid] = ok;
      localStorage.setItem('param-ineq-practice', JSON.stringify(saved));
      btn.disabled = true;
      updateProgress();
      typeset(item);
    };
  }

  function initVisualizer() {
    var select = document.getElementById('viz-preset');
    var slider = document.getElementById('param-slider');
    var output = document.getElementById('param-value');
    var stepsList = document.getElementById('steps-list');
    var legend = document.getElementById('viz-legend');
    var canvas = document.getElementById('graph-canvas');
    if (!select || !slider || !canvas || !D) return;

    select.innerHTML = '';
    D.PRESETS.forEach(function (p, i) {
      var opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = p.label;
      if (i === 0) opt.selected = true;
      select.appendChild(opt);
    });

    var preset = D.PRESETS[0];

    function applyPreset(id) {
      preset = D.PRESETS.find(function (p) { return p.id === id; }) || D.PRESETS[0];
      slider.min = preset.min;
      slider.max = preset.max;
      slider.step = preset.step;
      slider.value = preset.default;
      output.textContent = preset.default;
      if (legend) {
        legend.innerHTML =
          '<p><span class="legend-dot" style="background:var(--graph-curve)"></span>График f(x)</p>' +
          '<p><span class="legend-dot" style="background:var(--graph-positive)"></span>Решение</p>' +
          '<p style="margin-top:8px;font-size:0.78rem">' + preset.desc + '</p>';
      }
      render();
    }

    function render() {
      var aVal = parseFloat(slider.value);
      output.textContent = M.formatNumber(aVal);
      M.renderPlot(canvas, preset, aVal);
      var steps = M.buildSteps(preset, aVal);
      stepsList.innerHTML = steps.map(function (s, i) {
        return '<li>' + s.text + (s.math ? '<div class="step-math">\\(' + s.math + '\\)</div>' : '') + '</li>';
      }).join('');
      typeset(stepsList);
    }

    select.onchange = function () { applyPreset(select.value); };
    slider.oninput = function () { render(); };

    window.addEventListener('themechange', render);
    window.addEventListener('resize', render);

    applyPreset(preset.id);
  }

  function boot() {
    if (!window.ParamIneq || !window.PIMath) {
      var grid = document.getElementById('theory-grid');
      if (grid) grid.innerHTML = '<p class="boot-error">Не загружены скрипты data.js и math.js. Проверьте папку js/.</p>';
      return;
    }
    initTheme();
    initNav();
    initHero();
    renderTheory();
    renderTasks();
    renderPractice();
    initVisualizer();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
