/**
 * ParamMath — math engine + UI
 */
(function () {
  'use strict';

  var lang = localStorage.getItem('parammath-lang') || 'ru';
  var activeVariant = null;
  var practiceChecked = false;
  var lastAnswers = null;

  function t(obj) {
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] || obj.ru || obj.en || '';
  }

  function typeset(el) {
    if (window.MathJax && MathJax.typesetPromise) {
      MathJax.typesetPromise(el ? [el] : undefined).catch(function () {});
    }
  }

  /* ===== Math / Canvas ===== */
  var EPS = 1e-9;
  function wantsPositive(op) { return op === 'gt' || op === 'gte'; }
  function isStrict(op) { return op === 'gt' || op === 'lt'; }
  function discriminant(A, B, C) { return B * B - 4 * A * C; }
  function evaluateQuadratic(A, B, C, x) { return A * x * x + B * x + C; }

  function findRoots(A, B, C) {
    if (Math.abs(A) < EPS) {
      if (Math.abs(B) < EPS) return { type: 'none', roots: [] };
      return { type: 'linear', roots: [-C / B] };
    }
    var D = discriminant(A, B, C);
    if (D < -EPS) return { type: 'no-real', roots: [], D: D };
    if (Math.abs(D) <= EPS) return { type: 'double', roots: [-B / (2 * A)], D: 0 };
    var s = Math.sqrt(D);
    var x1 = (-B - s) / (2 * A);
    var x2 = (-B + s) / (2 * A);
    return { type: 'two', roots: x1 < x2 ? [x1, x2] : [x2, x1], D: D };
  }

  function solveQuadraticInequality(A, B, C, op) {
    var wp = wantsPositive(op);
    var strict = isStrict(op);
    var info = findRoots(A, B, C);
    var intervals = [];
    if (Math.abs(A) < EPS) {
      if (Math.abs(B) < EPS) {
        var ok = (op === 'gt' && C > 0) || (op === 'gte' && C >= 0) || (op === 'lt' && C < 0) || (op === 'lte' && C <= 0);
        if (ok) intervals.push({ from: -Infinity, to: Infinity, inclusive: true });
        return { intervals: intervals, roots: [] };
      }
      var x0 = -C / B;
      if (B > 0) {
        if (wp) intervals.push({ from: x0, to: Infinity, inclusive: !strict });
        else intervals.push({ from: -Infinity, to: x0, inclusive: !strict });
      } else {
        if (wp) intervals.push({ from: -Infinity, to: x0, inclusive: !strict });
        else intervals.push({ from: x0, to: Infinity, inclusive: !strict });
      }
      return { intervals: intervals, roots: [x0] };
    }
    if (info.type === 'no-real') {
      if ((A > 0 && wp) || (A < 0 && !wp)) intervals.push({ from: -Infinity, to: Infinity, inclusive: true });
      return { intervals: intervals, roots: [] };
    }
    if (info.type === 'double') {
      if (!strict) intervals.push({ from: -Infinity, to: Infinity, inclusive: true });
      return { intervals: intervals, roots: info.roots };
    }
    if (info.type === 'two') {
      var x1 = info.roots[0], x2 = info.roots[1];
      if ((A > 0) === wp) {
        intervals.push({ from: -Infinity, to: x1, inclusive: !strict });
        intervals.push({ from: x2, to: Infinity, inclusive: !strict });
      } else {
        intervals.push({ from: x1, to: x2, inclusive: !strict });
      }
      return { intervals: intervals, roots: info.roots };
    }
    return { intervals: [], roots: [] };
  }

  function formatNumber(n) {
    if (!isFinite(n)) return '\\infty';
    var r = Math.round(n * 1000) / 1000;
    return Number.isInteger(r) ? String(r) : r.toFixed(2).replace(/\.?0+$/, '');
  }

  var OP_SYM = { gt: '>', lt: '<', gte: '\\geq', lte: '\\leq' };

  function formatPoly(A, B, C) {
    var p = [];
    if (Math.abs(A) > 1e-9) p.push(formatNumber(A) + 'x^2');
    if (Math.abs(B) > 1e-9) p.push((B > 0 ? '+' : '') + formatNumber(B) + 'x');
    if (Math.abs(C) > 1e-9) p.push((C > 0 ? '+' : '') + formatNumber(C));
    return p.length ? p.join(' ') : '0';
  }

  function formatIntervals(intervals) {
    if (!intervals.length) return '\\varnothing';
    return intervals.map(function (iv) {
      if (iv.from === -Infinity && iv.to === Infinity) return '\\mathbb{R}';
      if (iv.from === -Infinity) return '(-\\infty;\\,' + formatNumber(iv.to) + (iv.inclusive ? ']' : ')');
      if (iv.to === Infinity) return (iv.inclusive ? '[' : '(') + formatNumber(iv.from) + ';\\,+\\infty)';
      return (iv.inclusive ? '[' : '(') + formatNumber(iv.from) + ';\\,' + formatNumber(iv.to) + (iv.inclusive ? ']' : ')');
    }).join(' \\cup ');
  }

  function buildSteps(preset, aVal) {
    var c = preset.coeffs(aVal);
    var A = c.A, B = c.B, C = c.C, op = preset.op;
    var steps = [];
    steps.push({ text: 'a = ' + formatNumber(aVal), math: formatPoly(A, B, C) + ' ' + OP_SYM[op] + ' 0' });
    if (Math.abs(A) < 1e-9) {
      steps.push({ text: 'Linear', math: formatNumber(B) + 'x + ' + formatNumber(C) + ' ' + OP_SYM[op] + ' 0' });
    } else {
      steps.push({ text: 'A = ' + formatNumber(A), math: 'D = ' + formatNumber(discriminant(A, B, C)) });
      var ri = findRoots(A, B, C);
      if (ri.type === 'two') steps.push({ text: 'Roots', math: 'x_1=' + formatNumber(ri.roots[0]) + ',\\; x_2=' + formatNumber(ri.roots[1]) });
      if (ri.type === 'no-real') steps.push({ text: 'D < 0', math: 'D < 0' });
      if (ri.type === 'double') steps.push({ text: 'D = 0', math: 'x_0=' + formatNumber(ri.roots[0]) });
    }
    var sol = solveQuadraticInequality(A, B, C, op);
    steps.push({ text: 'Solution', math: formatIntervals(sol.intervals) });
    return steps;
  }

  function CoordinatePlane(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.xMin = -6; this.xMax = 6; this.yMin = -4; this.yMax = 8;
    this.padding = 48;
    this.dpr = window.devicePixelRatio || 1;
    this.readTheme();
  }
  CoordinatePlane.prototype.readTheme = function () {
    var s = getComputedStyle(document.documentElement);
    this.colors = {
      grid: s.getPropertyValue('--grid-line').trim() || 'rgba(79,70,229,0.08)',
      axis: s.getPropertyValue('--graph-axis').trim() || '#94a3b8',
      curve: s.getPropertyValue('--graph-curve').trim() || '#4f46e5',
      fillPos: s.getPropertyValue('--graph-positive').trim() || 'rgba(79,70,229,0.25)',
      accent: s.getPropertyValue('--accent').trim() || '#4f46e5'
    };
  };
  CoordinatePlane.prototype.resize = function () {
    var rect = this.canvas.parentElement.getBoundingClientRect();
    var w = Math.max(rect.width || 400, 300);
    var h = Math.min(w * 0.6, 480);
    this.canvas.style.width = w + 'px';
    this.canvas.style.height = h + 'px';
    this.canvas.width = Math.floor(w * this.dpr);
    this.canvas.height = Math.floor(h * this.dpr);
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.scale(this.dpr, this.dpr);
    this.cssW = w; this.cssH = h;
  };
  CoordinatePlane.prototype.toScreen = function (x, y) {
    return {
      px: this.padding + ((x - this.xMin) / (this.xMax - this.xMin)) * (this.cssW - 2 * this.padding),
      py: this.cssH - this.padding - ((y - this.yMin) / (this.yMax - this.yMin)) * (this.cssH - 2 * this.padding)
    };
  };
  CoordinatePlane.prototype.clear = function () { this.ctx.clearRect(0, 0, this.cssW, this.cssH); };
  CoordinatePlane.prototype.drawGrid = function () {
    var ctx = this.ctx; ctx.strokeStyle = this.colors.grid;
    for (var x = this.xMin; x <= this.xMax; x++) {
      var p = this.toScreen(x, 0);
      ctx.beginPath(); ctx.moveTo(p.px, this.padding); ctx.lineTo(p.px, this.cssH - this.padding); ctx.stroke();
    }
    for (var y = this.yMin; y <= this.yMax; y++) {
      var p2 = this.toScreen(0, y);
      ctx.beginPath(); ctx.moveTo(this.padding, p2.py); ctx.lineTo(this.cssW - this.padding, p2.py); ctx.stroke();
    }
  };
  CoordinatePlane.prototype.drawAxes = function () {
    var ctx = this.ctx, o = this.toScreen(0, 0);
    ctx.strokeStyle = this.colors.axis; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(this.padding, o.py); ctx.lineTo(this.cssW - this.padding, o.py); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(o.px, this.padding); ctx.lineTo(o.px, this.cssH - this.padding); ctx.stroke();
  };
  CoordinatePlane.prototype.plotFunction = function (fn) {
    var ctx = this.ctx; ctx.strokeStyle = this.colors.curve; ctx.lineWidth = 2.5;
    var started = false; ctx.beginPath();
    for (var i = 0; i <= 500; i++) {
      var x = this.xMin + (i / 500) * (this.xMax - this.xMin);
      var y = fn(x);
      if (!isFinite(y)) { started = false; continue; }
      var p = this.toScreen(x, y);
      if (!started) { ctx.moveTo(p.px, p.py); started = true; } else ctx.lineTo(p.px, p.py);
    }
    ctx.stroke();
  };
  CoordinatePlane.prototype.fillRegion = function (x1, x2, fn) {
    var ctx = this.ctx, o = this.toScreen(0, 0), steps = 50, dx = (x2 - x1) / steps;
    ctx.beginPath();
    var p0 = this.toScreen(x1, 0); ctx.moveTo(p0.px, o.py);
    for (var i = 0; i <= steps; i++) {
      var x = x1 + i * dx;
      var p = this.toScreen(x, fn(x));
      ctx.lineTo(p.px, p.py);
    }
    var pe = this.toScreen(x2, 0); ctx.lineTo(pe.px, o.py); ctx.closePath(); ctx.fill();
  };
  CoordinatePlane.prototype.shadeWhere = function (fn, pred) {
    var ctx = this.ctx; ctx.fillStyle = this.colors.fillPos;
    var dx = (this.xMax - this.xMin) / 400, inR = false, startX = this.xMin;
    for (var i = 0; i <= 400; i++) {
      var x = this.xMin + i * dx;
      if (pred(x, fn(x))) { if (!inR) { inR = true; startX = x; } }
      else if (inR) { this.fillRegion(startX, x, fn); inR = false; }
    }
    if (inR) this.fillRegion(startX, this.xMax, fn);
  };
  CoordinatePlane.prototype.markRoots = function (roots) {
    var ctx = this.ctx, o = this.toScreen(0, 0), self = this;
    roots.forEach(function (x) {
      var p = self.toScreen(x, 0);
      ctx.fillStyle = self.colors.accent;
      ctx.beginPath(); ctx.arc(p.px, o.py, 5, 0, Math.PI * 2); ctx.fill();
    });
  };

  function renderPlot(canvas, preset, aVal) {
    var c = preset.coeffs(aVal);
    var A = c.A, B = c.B, C = c.C, op = preset.op;
    var plane = new CoordinatePlane(canvas);
    plane.resize(); plane.clear(); plane.drawGrid(); plane.drawAxes();
    var fn = function (x) { return evaluateQuadratic(A, B, C, x); };
    var sol = solveQuadraticInequality(A, B, C, op);
    var wp = wantsPositive(op), strict = isStrict(op);
    plane.shadeWhere(fn, function (x, y) {
      for (var i = 0; i < sol.intervals.length; i++) {
        var iv = sol.intervals[i];
        if ((iv.from === -Infinity || x > iv.from) && (iv.to === Infinity || x < iv.to)) {
          return strict ? (wp ? y > 0 : y < 0) : (wp ? y >= 0 : y <= 0);
        }
      }
      return false;
    });
    plane.plotFunction(fn);
    if (sol.roots && sol.roots.length) plane.markRoots(sol.roots);
  }

  /* ===== UI ===== */
  function applyStaticI18n() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (PM.UI[key]) el.textContent = t(PM.UI[key]);
    });
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
  }

  function initLang() {
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.onclick = function () {
        lang = btn.getAttribute('data-lang');
        localStorage.setItem('parammath-lang', lang);
        applyStaticI18n();
        renderTheory();
        renderAbout();
        if (practiceChecked && lastAnswers && activeVariant != null) {
          var v = PM.PRACTICE.find(function (x) { return x.id === activeVariant; });
          if (v) renderPracticeChecked(v, lastAnswers);
          else renderPractice();
        } else {
          renderPractice();
        }
        initVisualizer();
      };
    });
  }

  function initTheme() {
    var key = 'parammath-theme';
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

    // <base> breaks bare hash links (#id) — scroll in-page instead
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var href = a.getAttribute('href');
        if (!href || href === '#') return;
        var id = href.slice(1);
        var el = document.getElementById(id);
        if (!el) return;
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (history.replaceState) history.replaceState(null, '', '#' + id);
        else location.hash = id;
      });
    });
  }

  function initHero() {
    var canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var t0 = 0;
    function resize() {
      canvas.width = canvas.offsetWidth * (devicePixelRatio || 1);
      canvas.height = canvas.offsetHeight * (devicePixelRatio || 1);
    }
    function draw() {
      var w = canvas.offsetWidth, h = canvas.offsetHeight;
      if (w < 10) { requestAnimationFrame(draw); return; }
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(79,70,229,0.12)';
      for (var x = 0; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (var y = 0; y < h; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
      ctx.strokeStyle = '#4f46e5'; ctx.globalAlpha = 0.35; ctx.beginPath();
      for (var i = 0; i < w; i++) {
        var nx = (i / w) * 12 - 6;
        var py = h / 2 + 50 * Math.sin(nx + t0);
        if (i === 0) ctx.moveTo(i, py); else ctx.lineTo(i, py);
      }
      ctx.stroke(); ctx.globalAlpha = 1; t0 += 0.02; requestAnimationFrame(draw);
    }
    resize(); window.addEventListener('resize', resize); draw();
  }

  function renderTheory() {
    var grid = document.getElementById('theory-grid');
    if (!grid || !PM.THEORY) return;
    var html = '<div class="theory-sections">';
    PM.THEORY.sections.forEach(function (sec) {
      html += '<article class="theory-block glass"><h3 class="theory-block-title">' + t(sec.title) + '</h3><div class="theory-block-body">';
      (sec.paragraphs || []).forEach(function (p) { html += '<p>' + t(p) + '</p>'; });
      if (sec.list) {
        html += '<ul class="theory-list">';
        sec.list.forEach(function (li) { html += '<li>' + t(li) + '</li>'; });
        html += '</ul>';
      }
      (sec.paragraphsAfter || []).forEach(function (p) { html += '<p>' + t(p) + '</p>'; });
      html += '</div></article>';
    });
    html += '</div><div class="methods-wrap"><h3 class="theory-subheading">' + t(PM.UI['theory.methods']) + '</h3>';
    (PM.METHOD_BLOCKS || []).forEach(function (block) {
      html += '<section class="method-block glass">';
      html += '<h4 class="method-block-title">' + t(PM.UI[block.titleKey]) + '</h4>';
      if (block.cards) {
        html += '<div class="method-cards">';
        block.cards.forEach(function (card) {
          html += '<article class="method-card"><h5>' + t(card.title) + '</h5>';
          html += '<p class="method-lead">' + t(card.lead) + '</p>';
          html += '<div class="method-body">' + t(card.bodyHtml) + '</div></article>';
        });
        html += '</div>';
      }
      if (block.items) {
        html += '<div class="method-items">';
        block.items.forEach(function (item, idx) {
          html += '<div class="method-item"><span class="method-item-num">' + (idx + 1) + '</span>';
          html += '<div><h5>' + t(item.title) + '</h5>' + t(item.html) + '</div></div>';
        });
        html += '</div>';
      }
      html += '</section>';
    });
    html += '</div>';
    grid.innerHTML = html;
    typeset(grid);
  }

  function renderAbout() {
    var grid = document.getElementById('about-grid');
    if (!grid || !PM.ABOUT) return;
    grid.innerHTML = PM.ABOUT.map(function (card) {
      return '<article class="glass about-card"><h3>' + t(card.title) + '</h3>' + t(card.html) + '</article>';
    }).join('');
  }

  function renderPractice() {
    var root = document.getElementById('practice-root');
    if (!root || !PM.PRACTICE) return;
    if (activeVariant == null) {
      practiceChecked = false;
      lastAnswers = null;
      root.innerHTML =
        '<p class="practice-levels">' + t(PM.UI['practice.hintLevels']) + '</p>' +
        '<div class="variant-grid">' +
        PM.PRACTICE.map(function (v) {
          return (
            '<button type="button" class="variant-card glass" data-variant="' + v.id + '">' +
            '<span class="variant-num">' + t(v.title) + '</span>' +
            '<span class="variant-desc">' + t(v.desc) + '</span>' +
            '<span class="variant-meta">' + t(PM.UI['practice.questions']) + '</span>' +
            '<span class="btn btn-primary variant-start">' + t(PM.UI['practice.start']) + '</span>' +
            '</button>'
          );
        }).join('') +
        '</div>';
      root.querySelectorAll('[data-variant]').forEach(function (btn) {
        btn.onclick = function () {
          activeVariant = parseInt(btn.getAttribute('data-variant'), 10);
          practiceChecked = false;
          renderPractice();
        };
      });
      return;
    }

    var variant = PM.PRACTICE.find(function (v) { return v.id === activeVariant; });
    if (!variant) { activeVariant = null; renderPractice(); return; }

    if (practiceChecked && lastAnswers) {
      renderPracticeChecked(variant, lastAnswers);
      return;
    }

    var html =
      '<div class="practice-test">' +
      '<button type="button" class="btn-back" id="practice-back">' + t(PM.UI['practice.back']) + '</button>' +
      '<h3 class="practice-test-title">' + t(variant.title) + '</h3>';

    variant.questions.forEach(function (q, i) {
      html += '<div class="practice-item glass" data-q="' + i + '">';
      html += '<h4>' + (i + 1) + '. ' + t(q.q) + '</h4><div class="practice-options">';
      q.options.forEach(function (o) {
        html +=
          '<label><input type="radio" name="q' + i + '" value="' + o.id + '"' +
          (practiceChecked ? ' disabled' : '') + '>' +
          '<span><strong>' + o.id + ')</strong> ' + t(o.text) + '</span></label>';
      });
      html += '</div>';
      html += '</div>';
    });

    html += '<button type="button" class="btn-check btn-check-all" id="practice-check">' + t(PM.UI['practice.check']) + '</button>';
    html += '</div>';
    root.innerHTML = html;
    typeset(root);

    root.querySelectorAll('.practice-options').forEach(function (group) {
      group.querySelectorAll('label').forEach(function (lab) {
        var sync = function () {
          group.querySelectorAll('label').forEach(function (l) { l.classList.remove('selected'); });
          lab.classList.add('selected');
        };
        lab.addEventListener('click', sync);
        var input = lab.querySelector('input');
        if (input) input.addEventListener('change', sync);
      });
    });

    document.getElementById('practice-back').onclick = function () {
      activeVariant = null;
      practiceChecked = false;
      lastAnswers = null;
      renderPractice();
    };

    document.getElementById('practice-check').onclick = function () {
      var answers = {};
      variant.questions.forEach(function (q, i) {
        var sel = root.querySelector('input[name="q' + i + '"]:checked');
        answers[i] = sel ? sel.value : null;
      });
      lastAnswers = answers;
      practiceChecked = true;
      renderPracticeChecked(variant, answers);
    };
  }

  function renderPracticeChecked(variant, answers) {
    var root = document.getElementById('practice-root');
    var score = 0;
    var html =
      '<div class="practice-test">' +
      '<button type="button" class="btn-back" id="practice-back">' + t(PM.UI['practice.back']) + '</button>' +
      '<h3 class="practice-test-title">' + t(variant.title) + '</h3>';

    variant.questions.forEach(function (q, i) {
      var chosen = answers[i];
      var ok = chosen === q.correct;
      if (ok) score++;
      var status = !chosen
        ? t(PM.UI['practice.unanswered'])
        : (ok ? t(PM.UI['practice.correct']) : t(PM.UI['practice.incorrect']));
      html += '<div class="practice-item glass ' + (ok ? 'correct' : 'incorrect') + '">';
      html += '<h4>' + (i + 1) + '. ' + t(q.q) + '</h4><div class="practice-options">';
      q.options.forEach(function (o) {
        var mark = o.id === q.correct ? ' opt-right' : (chosen === o.id ? ' opt-wrong' : '');
        html +=
          '<label class="' + mark + '"><input type="radio" disabled ' +
          (chosen === o.id ? 'checked' : '') + '>' +
          '<span><strong>' + o.id + ')</strong> ' + t(o.text) + '</span></label>';
      });
      html +=
        '</div><div class="practice-review">' +
        '<p class="practice-feedback"><strong>' + status + '</strong></p>' +
        '<div class="solution-box"><strong>' + t(PM.UI['practice.solution']) + ':</strong> ' +
        t(q.solution) + '</div></div></div>';
    });

    html +=
      '<div class="practice-score glass"><strong>' + t(PM.UI['practice.result']) + ':</strong> ' +
      score + ' ' + t(PM.UI['practice.of']) + ' ' + variant.questions.length + '</div></div>';
    root.innerHTML = html;
    typeset(root);
    document.getElementById('practice-back').onclick = function () {
      activeVariant = null;
      practiceChecked = false;
      lastAnswers = null;
      renderPractice();
    };
  }

  function normalizeExpr(s) {
    var out = String(s || '')
      .replace(/≤/g, '<=')
      .replace(/≥/g, '>=')
      .replace(/≠/g, '!=')
      .replace(/−/g, '-')
      .replace(/·/g, '*')
      .replace(/×/g, '*')
      .replace(/\u00b2/g, '^2')
      .replace(/\u00b3/g, '^3');

    // |expr| → abs(expr)
    var prev;
    do {
      prev = out;
      out = out.replace(/\|([^|]+)\|/g, 'abs($1)');
    } while (out !== prev);

    // Protect function names from implicit-multiplication rules
    var fns = ['abs', 'sqrt', 'sin', 'cos', 'tan', 'exp', 'log', 'ln'];
    fns.forEach(function (fn, i) {
      var re = new RegExp('\\b' + fn + '\\s*\\(', 'gi');
      out = out.replace(re, '@@F' + i + '@@(');
    });

    out = out
      .replace(/(\d)([a-zA-Z(])/g, '$1*$2')
      .replace(/([)])(\()/g, '$1*$2')
      .replace(/([)])(\d)/g, '$1*$2')
      .replace(/([xa])(\()/gi, '$1*$2')
      .replace(/([xa])([xa])/gi, '$1*$2');

    fns.forEach(function (fn, i) {
      out = out.split('@@F' + i + '@@(').join(fn + '(');
    });

    return out.trim();
  }

  function parseInequality(raw) {
    var s = normalizeExpr(raw);
    var m = s.match(/^(.+?)(<=|>=|<|>)(.+)$/);
    if (!m) throw new Error('no-op');
    var left = m[1].trim();
    var op = m[2];
    var right = m[3].trim();
    if (!left || !right) throw new Error('empty-side');
    return { left: left, op: op, right: right, raw: s };
  }

  function parseInput(raw) {
    var text = String(raw || '').trim();
    if (!text) throw new Error('empty');
    // strip optional system braces { ... }
    text = text.replace(/^\s*\{\s*/, '').replace(/\s*\}\s*$/, '');
    var chunks = text.split(/[\n;]+/).map(function (p) { return p.trim(); }).filter(Boolean);
    if (!chunks.length) throw new Error('empty');
    var inequalities = chunks.map(parseInequality);
    var joined = inequalities.map(function (ineq) { return ineq.raw; }).join('; ');
    var hasAbs = /abs\s*\(/.test(joined) || /\|/.test(String(raw || ''));
    return {
      type: inequalities.length > 1 ? 'system' : 'single',
      inequalities: inequalities,
      hasAbs: hasAbs,
      raw: joined
    };
  }

  function evalExpr(expr, x, a) {
    if (typeof math === 'undefined') throw new Error('mathjs');
    var scope = {
      x: x,
      a: a,
      abs: Math.abs,
      sqrt: Math.sqrt,
      sin: Math.sin,
      cos: Math.cos,
      tan: Math.tan,
      exp: Math.exp,
      log: Math.log,
      ln: Math.log,
      pi: Math.PI,
      e: Math.E
    };
    return math.evaluate(expr, scope);
  }

  function holds(diff, op) {
    if (op === '>') return diff > 1e-9;
    if (op === '>=') return diff >= -1e-9;
    if (op === '<') return diff < -1e-9;
    if (op === '<=') return diff <= 1e-9;
    return false;
  }

  function ineqDiff(ineq, x, a) {
    return evalExpr(ineq.left, x, a) - evalExpr(ineq.right, x, a);
  }

  function ineqHolds(ineq, x, a) {
    try {
      return holds(ineqDiff(ineq, x, a), ineq.op);
    } catch (e) {
      return false;
    }
  }

  function systemHolds(parsed, x, a) {
    for (var i = 0; i < parsed.inequalities.length; i++) {
      if (!ineqHolds(parsed.inequalities[i], x, a)) return false;
    }
    return true;
  }

  function scanSystemIntervals(parsed, aVal, xMin, xMax, samples) {
    var intervals = [];
    var dx = (xMax - xMin) / samples;
    var inR = false, start = xMin;
    for (var i = 0; i <= samples; i++) {
      var x = xMin + i * dx;
      var ok = systemHolds(parsed, x, aVal);
      if (ok && !inR) { inR = true; start = x; }
      else if (!ok && inR) { intervals.push([start, x]); inR = false; }
    }
    if (inR) intervals.push([start, xMax]);
    return intervals;
  }

  var CURVE_COLORS = ['#818cf8', '#06b6d4', '#f59e0b', '#ec4899'];

  function shadeSolutionBands(plane, parsed, aVal) {
    var ctx = plane.ctx;
    var fill = plane.colors.fillPos;
    var dx = (plane.xMax - plane.xMin) / 500;
    var inR = false, startX = plane.xMin;

    function fillBand(x1, x2) {
      var p1 = plane.toScreen(x1, 0);
      var p2 = plane.toScreen(x2, 0);
      ctx.fillStyle = fill;
      ctx.fillRect(
        Math.min(p1.px, p2.px),
        plane.padding,
        Math.abs(p2.px - p1.px),
        plane.cssH - 2 * plane.padding
      );
    }

    for (var i = 0; i <= 500; i++) {
      var x = plane.xMin + i * dx;
      if (systemHolds(parsed, x, aVal)) {
        if (!inR) { inR = true; startX = x; }
      } else if (inR) {
        fillBand(startX, x);
        inR = false;
      }
    }
    if (inR) fillBand(startX, plane.xMax);
  }

  function renderParsedPlot(canvas, parsed, aVal) {
    var plane = new CoordinatePlane(canvas);
    plane.resize(); plane.clear(); plane.drawGrid(); plane.drawAxes();

    if (parsed.inequalities.length === 1) {
      var ineq = parsed.inequalities[0];
      var fn = function (x) {
        try { return ineqDiff(ineq, x, aVal); } catch (e) { return NaN; }
      };
      plane.shadeWhere(fn, function (x, y) {
        if (!isFinite(y)) return false;
        return holds(y, ineq.op);
      });
      plane.plotFunction(fn);
      return;
    }

    shadeSolutionBands(plane, parsed, aVal);
    parsed.inequalities.forEach(function (ineq, idx) {
      var saved = plane.colors.curve;
      plane.colors.curve = CURVE_COLORS[idx % CURVE_COLORS.length];
      plane.plotFunction(function (x) {
        try { return ineqDiff(ineq, x, aVal); } catch (e) { return NaN; }
      });
      plane.colors.curve = saved;
    });
  }

  var vizReady = false;
  var currentParsed = null;

  function renderSyntaxPanel() {
    var box = document.getElementById('expr-syntax');
    if (!box) return;
    box.innerHTML =
      '<p class="expr-syntax-title">' + t(PM.UI['viz.syntaxTitle']) + '</p>' +
      '<ul class="expr-syntax-list">' +
      '<li><strong>' + t({ ru: 'Знаки сравнения:', kz: 'Салыстыру таңбалары:', en: 'Comparison signs:' }) +
      '</strong> <code>&gt;</code> <code>&lt;</code> <code>&gt;=</code> <code>&lt;=</code></li>' +
      '<li><strong>' + t({ ru: 'Арифметические операции:', kz: 'Арифметикалық амалдар:', en: 'Arithmetic operations:' }) + '</strong>' +
      '<ul class="expr-syntax-sub">' +
      '<li><strong>' + t({ ru: 'Степень:', kz: 'Дәреже:', en: 'Power:' }) + '</strong> <code>x^2</code>, <code>x^3</code></li>' +
      '<li><strong>' + t({ ru: 'Умножение:', kz: 'Көбейту:', en: 'Multiplication:' }) +
      '</strong> <code>2*x</code>, <code>a*x</code> <span class="syntax-note">(' +
      t({ ru: 'знак', kz: 'таңба', en: 'the' }) + ' <code>*</code> ' +
      t({ ru: 'обязателен', kz: 'міндетті', en: 'is required' }) + ')</span></li>' +
      '</ul></li>' +
      '<li><strong>' + t({ ru: 'Модуль:', kz: 'Модуль:', en: 'Absolute value:' }) +
      '</strong> <code>|x-a|</code> ' + t({ ru: 'или', kz: 'немесе', en: 'or' }) +
      ' <code>abs(x-a)</code></li>' +
      '<li><strong>' + t({ ru: 'Системы:', kz: 'Жүйелер:', en: 'Systems:' }) + '</strong> ' +
      t({
        ru: 'несколько неравенств перечисляются через точку с запятой',
        kz: 'бірнеше теңсіздік нүктелі үтір арқылы жазылады',
        en: 'list several inequalities separated by a semicolon'
      }) + ' ( <code>;</code> )</li>' +
      '</ul>';
  }

  function initVisualizer() {
    var input = document.getElementById('viz-expr');
    var applyBtn = document.getElementById('viz-apply');
    var slider = document.getElementById('param-slider');
    var output = document.getElementById('param-value');
    var stepsList = document.getElementById('steps-list');
    var legend = document.getElementById('viz-legend');
    var canvas = document.getElementById('graph-canvas');
    var errEl = document.getElementById('viz-error');
    var noteEl = document.querySelector('.viz-note');
    if (!input || !slider || !canvas) return;

    renderSyntaxPanel();
    if (noteEl && PM.UI['viz.note']) noteEl.textContent = t(PM.UI['viz.note']);

    function compileAndRender() {
      if (errEl) { errEl.hidden = true; errEl.textContent = ''; }
      try {
        currentParsed = parseInput(input.value);
        var a0 = parseFloat(slider.value);
        currentParsed.inequalities.forEach(function (ineq) {
          evalExpr(ineq.left, 0, a0);
          evalExpr(ineq.right, 0, a0);
        });
        render();
      } catch (e) {
        currentParsed = null;
        if (errEl) {
          errEl.hidden = false;
          errEl.textContent = t(PM.UI['viz.error']);
        }
        if (stepsList) stepsList.innerHTML = '';
      }
    }

    function render() {
      if (!currentParsed) return;
      var aVal = parseFloat(slider.value);
      output.textContent = formatNumber(aVal);
      renderParsedPlot(canvas, currentParsed, aVal);

      if (legend) {
        var tags = [];
        if (currentParsed.type === 'system') tags.push(t(PM.UI['viz.typeSystem']));
        if (currentParsed.hasAbs) tags.push(t(PM.UI['viz.typeAbs']));
        legend.innerHTML =
          (tags.length ? '<p class="viz-type-tags">' + tags.map(function (s) {
            return '<span class="viz-tag">' + s + '</span>';
          }).join('') + '</p>' : '') +
          '<p><span class="legend-dot" style="background:var(--graph-curve)"></span>' + t(PM.UI['viz.legendCurve']) + '</p>' +
          '<p><span class="legend-dot" style="background:var(--graph-positive)"></span>' +
          (currentParsed.type === 'system' ? t(PM.UI['viz.legendSystem']) : t(PM.UI['viz.legendFill'])) +
          '</p>';
        typeset(legend);
      }

      var intervals = scanSystemIntervals(currentParsed, aVal, -6, 6, 500);
      var ivText = intervals.length
        ? intervals.map(function (iv) {
            return '(' + formatNumber(iv[0]) + ';\\,' + formatNumber(iv[1]) + ')';
          }).join(' \\cup ')
        : '\\varnothing';

      var html = '<li>' + currentParsed.raw.replace(/</g, '&lt;') + '</li>';
      html += '<li>' + t({ ru: 'Значение параметра', kz: 'Параметр мәні', en: 'Parameter value' }) +
        ': <strong>a = ' + formatNumber(aVal) + '</strong></li>';

      currentParsed.inequalities.forEach(function (ineq, idx) {
        var prefix = currentParsed.inequalities.length > 1 ? (idx + 1) + ') ' : '';
        var leftDisp = ineq.left.replace(/\ba\b/g, '(' + formatNumber(aVal) + ')');
        var rightDisp = ineq.right.replace(/\ba\b/g, '(' + formatNumber(aVal) + ')');
        html +=
          '<li>' + prefix + t({
            ru: 'При текущем a',
            kz: 'Ағымдағы a кезінде',
            en: 'At current a'
          }) + ':<div class="step-math">' +
          (leftDisp + ' ' + ineq.op + ' ' + rightDisp).replace(/</g, '&lt;') +
          '</div></li>';
      });

      html += '<li>x ∈ <div class="step-math">\\(' + ivText + '\\)</div></li>';
      stepsList.innerHTML = html;
      typeset(stepsList);
    }

    if (!vizReady) {
      if (applyBtn) applyBtn.onclick = function () { compileAndRender(); };
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          compileAndRender();
        }
      });
      slider.oninput = function () {
        output.textContent = formatNumber(parseFloat(slider.value));
        if (currentParsed) render();
      };
      window.addEventListener('themechange', function () { if (currentParsed) render(); });
      window.addEventListener('resize', function () { if (currentParsed) render(); });
      vizReady = true;
      compileAndRender();
    } else {
      renderSyntaxPanel();
      if (noteEl && PM.UI['viz.note']) noteEl.textContent = t(PM.UI['viz.note']);
      if (applyBtn) applyBtn.textContent = t(PM.UI['viz.apply']);
      if (currentParsed) render();
      else compileAndRender();
    }
  }

  function boot() {
    applyStaticI18n();
    initLang();
    initTheme();
    initNav();
    initHero();
    renderTheory();
    renderAbout();
    renderPractice();
    initVisualizer();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
