/**
 * Математика и Canvas — без ES-модулей (window.PIMath)
 */
(function (global) {
  var EPS = 1e-9;

  function wantsPositive(op) {
    return op === 'gt' || op === 'gte';
  }
  function isStrict(op) {
    return op === 'gt' || op === 'lt';
  }

  function discriminant(A, B, C) {
    return B * B - 4 * A * C;
  }

  function evaluateQuadratic(A, B, C, x) {
    return A * x * x + B * x + C;
  }

  function findRoots(A, B, C) {
    if (Math.abs(A) < EPS) {
      if (Math.abs(B) < EPS) return { type: 'none', roots: [] };
      return { type: 'linear', roots: [-C / B] };
    }
    var D = discriminant(A, B, C);
    if (D < -EPS) return { type: 'no-real', roots: [], D: D };
    if (Math.abs(D) <= EPS) {
      return { type: 'double', roots: [-B / (2 * A)], D: 0 };
    }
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

    var roots = info.roots;
    var type = info.type;
    if (type === 'no-real') {
      if ((A > 0 && wp) || (A < 0 && !wp)) intervals.push({ from: -Infinity, to: Infinity, inclusive: true });
      return { intervals: intervals, roots: [] };
    }
    if (type === 'double') {
      if (!strict) intervals.push({ from: -Infinity, to: Infinity, inclusive: true });
      return { intervals: intervals, roots: roots };
    }
    if (type === 'two') {
      var x1 = roots[0];
      var x2 = roots[1];
      var outside = A > 0;
      if (outside === wp) {
        intervals.push({ from: -Infinity, to: x1, inclusive: !strict });
        intervals.push({ from: x2, to: Infinity, inclusive: !strict });
      } else {
        intervals.push({ from: x1, to: x2, inclusive: !strict });
      }
      return { intervals: intervals, roots: roots };
    }
    return { intervals: [], roots: [] };
  }

  function formatNumber(n) {
    if (!isFinite(n)) return '\\infty';
    var r = Math.round(n * 1000) / 1000;
    return Number.isInteger(r) ? String(r) : r.toFixed(2).replace(/\.?0+$/, '');
  }

  var OP_SYM = { gt: '>', lt: '<', gte: '\\geq', lte: '\\leq' };

  function buildSteps(preset, aVal) {
    var c = preset.coeffs(aVal);
    var A = c.A, B = c.B, C = c.C;
    var op = preset.op;
    var steps = [];
    var poly = formatPoly(A, B, C) + ' ' + (OP_SYM[op] || op) + ' 0';

    steps.push({ text: 'Подставим a = ' + formatNumber(aVal) + '.', math: poly });
    if (Math.abs(A) < 1e-9) {
      steps.push({ text: 'Линейное неравенство.', math: formatNumber(B) + 'x + ' + formatNumber(C) + ' ' + OP_SYM[op] + ' 0' });
    } else {
      steps.push({ text: 'A = ' + formatNumber(A) + (A > 0 ? ', ветви вверх.' : ', ветви вниз.'), math: 'D = ' + formatNumber(discriminant(A, B, C)) });
      var ri = findRoots(A, B, C);
      if (ri.type === 'two') steps.push({ text: 'Два корня на оси.', math: 'x_1=' + formatNumber(ri.roots[0]) + ',\\; x_2=' + formatNumber(ri.roots[1]) });
      if (ri.type === 'no-real') steps.push({ text: 'D < 0 — корней нет.', math: 'D < 0' });
      if (ri.type === 'double') steps.push({ text: 'D = 0 — один корень.', math: 'x_0=' + formatNumber(ri.roots[0]) });
    }
    var sol = solveQuadraticInequality(A, B, C, op);
    steps.push({ text: 'Сравните с закрашенной областью на графике.', math: formatIntervals(sol.intervals) });
    return steps;
  }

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
      text: s.getPropertyValue('--text-muted').trim() || '#5c6378',
      curve: s.getPropertyValue('--graph-curve').trim() || '#4f46e5',
      fillPos: s.getPropertyValue('--graph-positive').trim() || 'rgba(79,70,229,0.25)',
      accent: s.getPropertyValue('--accent').trim() || '#4f46e5',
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
    this.cssW = w;
    this.cssH = h;
  };

  CoordinatePlane.prototype.toScreen = function (x, y) {
    return {
      px: this.padding + ((x - this.xMin) / (this.xMax - this.xMin)) * (this.cssW - 2 * this.padding),
      py: this.cssH - this.padding - ((y - this.yMin) / (this.yMax - this.yMin)) * (this.cssH - 2 * this.padding),
    };
  };

  CoordinatePlane.prototype.clear = function () {
    this.ctx.clearRect(0, 0, this.cssW, this.cssH);
  };

  CoordinatePlane.prototype.drawGrid = function () {
    var ctx = this.ctx;
    ctx.strokeStyle = this.colors.grid;
    var step = 1;
    for (var x = this.xMin; x <= this.xMax; x += step) {
      var p = this.toScreen(x, 0);
      ctx.beginPath(); ctx.moveTo(p.px, this.padding); ctx.lineTo(p.px, this.cssH - this.padding); ctx.stroke();
    }
    for (var y = this.yMin; y <= this.yMax; y += step) {
      var p2 = this.toScreen(0, y);
      ctx.beginPath(); ctx.moveTo(this.padding, p2.py); ctx.lineTo(this.cssW - this.padding, p2.py); ctx.stroke();
    }
  };

  CoordinatePlane.prototype.drawAxes = function () {
    var ctx = this.ctx;
    var o = this.toScreen(0, 0);
    ctx.strokeStyle = this.colors.axis;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(this.padding, o.py); ctx.lineTo(this.cssW - this.padding, o.py); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(o.px, this.padding); ctx.lineTo(o.px, this.cssH - this.padding); ctx.stroke();
  };

  CoordinatePlane.prototype.plotFunction = function (fn) {
    var ctx = this.ctx;
    ctx.strokeStyle = this.colors.curve;
    ctx.lineWidth = 2.5;
    var started = false;
    ctx.beginPath();
    for (var i = 0; i <= 500; i++) {
      var x = this.xMin + (i / 500) * (this.xMax - this.xMin);
      var y = fn(x);
      if (!isFinite(y)) { started = false; continue; }
      var p = this.toScreen(x, y);
      if (!started) { ctx.moveTo(p.px, p.py); started = true; } else ctx.lineTo(p.px, p.py);
    }
    ctx.stroke();
  };

  CoordinatePlane.prototype.shadeWhere = function (fn, pred) {
    var ctx = this.ctx;
    ctx.fillStyle = this.colors.fillPos;
    var dx = (this.xMax - this.xMin) / 400;
    var inR = false, startX = this.xMin;
    for (var i = 0; i <= 400; i++) {
      var x = this.xMin + i * dx;
      if (pred(x, fn(x))) {
        if (!inR) { inR = true; startX = x; }
      } else if (inR) {
        this.fillRegion(startX, x, fn);
        inR = false;
      }
    }
    if (inR) this.fillRegion(startX, this.xMax, fn);
  };

  CoordinatePlane.prototype.fillRegion = function (x1, x2, fn) {
    var ctx = this.ctx;
    var o = this.toScreen(0, 0);
    var steps = 50;
    var dx = (x2 - x1) / steps;
    ctx.beginPath();
    var p0 = this.toScreen(x1, 0);
    ctx.moveTo(p0.px, o.py);
    for (var i = 0; i <= steps; i++) {
      var x = x1 + i * dx;
      var p = this.toScreen(x, fn(x));
      ctx.lineTo(p.px, p.py);
    }
    var pe = this.toScreen(x2, 0);
    ctx.lineTo(pe.px, o.py);
    ctx.closePath();
    ctx.fill();
  };

  CoordinatePlane.prototype.markRoots = function (roots) {
    var ctx = this.ctx;
    var o = this.toScreen(0, 0);
    var self = this;
    roots.forEach(function (x) {
      var p = self.toScreen(x, 0);
      ctx.fillStyle = self.colors.accent;
      ctx.beginPath();
      ctx.arc(p.px, o.py, 5, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  function renderPlot(canvas, preset, aVal) {
    var c = preset.coeffs(aVal);
    var A = c.A, B = c.B, C = c.C;
    var op = preset.op;
    var plane = new CoordinatePlane(canvas);
    plane.resize();
    plane.clear();
    plane.drawGrid();
    plane.drawAxes();
    var fn = function (x) { return evaluateQuadratic(A, B, C, x); };
    var sol = solveQuadraticInequality(A, B, C, op);
    var wp = wantsPositive(op);
    var strict = isStrict(op);
    plane.shadeWhere(fn, function (x, y) {
      for (var i = 0; i < sol.intervals.length; i++) {
        var iv = sol.intervals[i];
        if ((iv.from === -Infinity || x > iv.from) && (iv.to === Infinity || x < iv.to)) {
          if (strict) return wp ? y > 0 : y < 0;
          return wp ? y >= 0 : y <= 0;
        }
      }
      return false;
    });
    plane.plotFunction(fn);
    if (sol.roots && sol.roots.length) plane.markRoots(sol.roots);
    return sol;
  }

  global.PIMath = {
    solveQuadraticInequality: solveQuadraticInequality,
    evaluateQuadratic: evaluateQuadratic,
    buildSteps: buildSteps,
    renderPlot: renderPlot,
    formatNumber: formatNumber,
  };
})(window);
