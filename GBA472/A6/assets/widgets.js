/* Interactive parts of the module on the linear probability model, nonlinear regression in Python and
 * cross-validation. Each widget is registered in window.Widgets and built the first time its slide is shown:
 *   <div class="widget" data-widget="lpm" data-mode="try"></div>
 * Charts are plain SVG (no library); colours come from CSS classes in player.css and in the page's own <style>,
 * so they follow light/dark mode. Data: window.A6 from assets/a6data.js (written by code/A6_examples.py).
 * The helpers (Plot, histogram, seg, button, frame, rng) are those of the earlier modules' widgets.js.
 *
 * Widgets: lpm (Titanic survival against the fare: the LPM line and the logit/probit S-curves; data-mode "line",
 * "flaw" and "logit" draw fixed pictures for the slides, "try" adds a fare slider and the share that survived by
 * fare group), forms (test scores and income: line, quadratic or log, with the effect of $1,000 more income),
 * overfit (polynomials of degree 1-10 estimated on 25/50/100 random districts, R² in the sample and on the
 * other districts), kfold (five-fold cross-validation on the 420 districts, one left-out fold at a time, with the
 * folds of code/A6_examples.py, so the numbers match the Python cells).
 */
(function () {
  "use strict";
  const W = (window.Widgets = window.Widgets || {});
  const NS = "http://www.w3.org/2000/svg";

  /* ---------------- small helpers ---------------- */
  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function h(html) { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  const fmt = (v, d = 2) => (Number.isFinite(v) ? v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }) : "–");
  const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
  const sd = (a) => { const m = mean(a); return Math.sqrt(a.reduce((s, v) => s + (v - m) * (v - m), 0) / (a.length - 1)); };
  const normPdf = (z) => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);

  // seeded generator (mulberry32): fixed seeds give every student the same picture
  function rng(seed) {
    let a = seed >>> 0;
    const u = () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    let spare = null;
    const norm = () => {
      if (spare !== null) { const s = spare; spare = null; return s; }
      let x, y, r;
      do { x = 2 * u() - 1; y = 2 * u() - 1; r = x * x + y * y; } while (r >= 1 || r === 0);
      const f = Math.sqrt((-2 * Math.log(r)) / r);
      spare = y * f;
      return x * f;
    };
    return { u, norm, exp: () => -Math.log(1 - u()), int: (n) => Math.floor(u() * n) };
  }
  const R = rng((Date.now() ^ (Math.random() * 1e9)) >>> 0);

  function niceTicks(lo, hi, n) {
    const span = hi - lo, raw = span / (n || 5), mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => span / s <= (n || 5) + 0.5) || 10 * mag;
    const out = [];
    for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + 1e-9; v += step) out.push(+v.toFixed(10));
    return out;
  }

  /* An SVG chart with linear scales and layered groups. */
  class Plot {
    constructor(host, o) {
      this.o = Object.assign({ w: 480, h: 290, m: { t: 16, r: 16, b: 44, l: 60 }, x: [0, 1], y: [0, 1] }, o);
      const { w, h: H } = this.o;
      this.svg = el("svg", { viewBox: `0 0 ${w} ${H}`, class: "plot", role: "img", "aria-label": o.label || "chart" }, host);
      this.g = {};
      ["grid", "back", "main", "front", "axis", "top"].forEach((k) => (this.g[k] = el("g", { class: k }, this.svg)));
      this.setX(...this.o.x);
      this.setY(...this.o.y);
    }
    get iw() { return this.o.w - this.o.m.l - this.o.m.r; }
    get ih() { return this.o.h - this.o.m.t - this.o.m.b; }
    setX(lo, hi) { this.x0 = lo; this.x1 = hi; }
    setY(lo, hi) { this.y0 = lo; this.y1 = hi; }
    sx(v) { return this.o.m.l + ((v - this.x0) / (this.x1 - this.x0)) * this.iw; }
    sy(v) { return this.o.m.t + this.ih - ((v - this.y0) / (this.y1 - this.y0)) * this.ih; }
    clear(k) { const g = this.g[k]; while (g.firstChild) g.removeChild(g.firstChild); return g; }
    axes(o) {
      o = Object.assign({ xt: null, yt: null, xf: (v) => v, yf: (v) => v, grid: true, xlab: "", ylab: "", noY: false }, o);
      const ax = this.clear("axis"), gr = this.clear("grid"), m = this.o.m;
      const xb = m.t + this.ih;
      el("line", { x1: m.l, x2: m.l + this.iw, y1: xb, y2: xb }, ax);
      (o.xt || niceTicks(this.x0, this.x1, 6)).forEach((v) => {
        const x = this.sx(v);
        el("line", { x1: x, x2: x, y1: xb, y2: xb + 5 }, ax);
        el("text", { x, y: xb + 18, "text-anchor": "middle" }, ax).textContent = o.xf(v);
      });
      if (o.xlab) el("text", { x: m.l + this.iw / 2, y: this.o.h - 4, "text-anchor": "middle", class: "lbl" }, ax).textContent = o.xlab;
      if (!o.noY) {
        el("line", { x1: m.l, x2: m.l, y1: m.t, y2: xb }, ax);
        (o.yt || niceTicks(this.y0, this.y1, 5)).forEach((v) => {
          const y = this.sy(v);
          el("line", { x1: m.l - 5, x2: m.l, y1: y, y2: y }, ax);
          el("text", { x: m.l - 8, y: y + 4, "text-anchor": "end" }, ax).textContent = o.yf(v);
          if (o.grid) el("line", { x1: m.l, x2: m.l + this.iw, y1: y, y2: y }, gr);
        });
        if (o.ylab) el("text", { x: 14, y: m.t + this.ih / 2, "text-anchor": "middle", class: "lbl", transform: `rotate(-90 14 ${m.t + this.ih / 2})` }, ax).textContent = o.ylab;
      }
    }
    line(x1, y1, x2, y2, cls, layer) { return el("line", { x1: this.sx(x1), y1: this.sy(y1), x2: this.sx(x2), y2: this.sy(y2), class: cls }, this.g[layer || "main"]); }
    vline(x, cls, label, layer, dy) {
      const g = this.g[layer || "front"], X = this.sx(x);
      el("line", { x1: X, x2: X, y1: this.o.m.t, y2: this.o.m.t + this.ih, class: cls }, g);
      if (label) {
        const right = X < this.o.m.l + this.iw * 0.7;
        el("text", { x: X + (right ? 5 : -5), y: this.o.m.t + 12 + (dy || 0), "text-anchor": right ? "start" : "end", class: cls === "est" ? "est-label" : "truth-label" }, g).textContent = label;
      }
    }
    path(pts, cls, layer) {
      const d = pts.filter((p) => Number.isFinite(p[1])).map((p, k) => `${k ? "L" : "M"}${this.sx(p[0]).toFixed(1)},${this.sy(p[1]).toFixed(1)}`).join("");
      return el("path", { d, class: cls }, this.g[layer || "main"]);
    }
    bars(edges, heights, cls, layer) {
      const g = this.g[layer || "main"];
      heights.forEach((v, k) => {
        if (!v) return;
        const x = this.sx(edges[k]), x2 = this.sx(edges[k + 1]), y = this.sy(Math.min(v, this.y1));
        el("rect", { x: x + 0.5, y, width: Math.max(0.5, x2 - x - 1), height: Math.max(0, this.sy(this.y0) - y), class: cls }, g);
      });
    }
    dot(x, y, r, cls, layer) { return el("circle", { cx: this.sx(x), cy: this.sy(y), r, class: cls }, this.g[layer || "main"]); }
    text(x, y, s, attrs, layer) { const t = el("text", Object.assign({ x: this.sx(x), y: this.sy(y) }, attrs || {}), this.g[layer || "top"]); t.textContent = s; return t; }
    // data coordinates of a mouse event, or null outside the plot area
    at(ev) {
      const r = this.svg.getBoundingClientRect(), m = this.o.m;
      const px = (ev.clientX - r.left) * (this.o.w / r.width), py = (ev.clientY - r.top) * (this.o.h / r.height);
      if (px < m.l || px > m.l + this.iw || py < m.t || py > m.t + this.ih) return null;
      return [this.x0 + ((px - m.l) / this.iw) * (this.x1 - this.x0), this.y0 + ((m.t + this.ih - py) / this.ih) * (this.y1 - this.y0)];
    }
  }
  function histogram(values, lo, hi, nb) {
    const w = (hi - lo) / nb, c = new Array(nb).fill(0);
    values.forEach((v) => { const k = Math.floor((v - lo) / w); if (k >= 0 && k < nb) c[k]++; });
    return { edges: Array.from({ length: nb + 1 }, (_, k) => lo + k * w), counts: c, w };
  }
  function seg(options, value, onChange) {
    const box = h(`<span class="seg"></span>`);
    options.forEach(([v, label]) => {
      const b = h(`<button type="button">${label}</button>`);
      if (v === value) b.classList.add("on");
      b.addEventListener("click", () => { box.querySelectorAll("button").forEach((x) => x.classList.remove("on")); b.classList.add("on"); onChange(v); });
      box.appendChild(b);
    });
    return box;
  }
  function button(label, cls, onClick) { const b = h(`<button type="button" class="btn small ${cls || ""}">${label}</button>`); b.addEventListener("click", onClick); return b; }
  function frame(root, titles) {
    const charts = h(`<div class="charts${titles.length === 1 ? " one" : titles.length === 3 ? " three" : ""}"></div>`);
    const hosts = titles.map((t) => { const d = h(`<div><div class="chart-title">${t}</div></div>`); charts.appendChild(d); return d; });
    return { charts, hosts };
  }

  /* ---------------- least squares and the models of this module ---------------- */
  // OLS by Householder QR (stable for the polynomials of degree up to 10); X is an array of rows
  function lsq(X, y) {
    const n = X.length, k = X[0].length, A = X.map((r) => r.slice()), b = y.slice();
    for (let j = 0; j < k; j++) {
      let nrm = 0;
      for (let i = j; i < n; i++) nrm += A[i][j] * A[i][j];
      nrm = Math.sqrt(nrm);
      if (nrm === 0) continue;
      const s = A[j][j] > 0 ? -nrm : nrm, v = new Array(n).fill(0);
      v[j] = A[j][j] - s;
      for (let i = j + 1; i < n; i++) v[i] = A[i][j];
      let vv = 0;
      for (let i = j; i < n; i++) vv += v[i] * v[i];
      if (vv === 0) continue;
      for (let c = j; c < k; c++) {
        let d = 0;
        for (let i = j; i < n; i++) d += v[i] * A[i][c];
        const f = (2 * d) / vv;
        for (let i = j; i < n; i++) A[i][c] -= f * v[i];
      }
      let d = 0;
      for (let i = j; i < n; i++) d += v[i] * b[i];
      const f = (2 * d) / vv;
      for (let i = j; i < n; i++) b[i] -= f * v[i];
    }
    const beta = new Array(k).fill(0);
    for (let j = k - 1; j >= 0; j--) {
      let s = b[j];
      for (let c = j + 1; c < k; c++) s -= A[j][c] * beta[c];
      beta[j] = Math.abs(A[j][j]) < 1e-12 ? 0 : s / A[j][j];
    }
    return beta;
  }
  // spec: {deg: 1..10} (a polynomial in standardized x) or {log: true}; returns the prediction function
  function fitModel(xs, ys, spec) {
    if (spec.log) {
      const b = lsq(xs.map((x) => [1, Math.log(x)]), ys);
      return (x) => b[0] + b[1] * Math.log(x);
    }
    const m = mean(xs), s = sd(xs);
    const row = (x) => { const z = (x - m) / s, r = [1]; for (let j = 1; j <= spec.deg; j++) r.push(r[j - 1] * z); return r; };
    const b = lsq(xs.map(row), ys);
    return (x) => { const r = row(x); let v = 0; for (let j = 0; j < r.length; j++) v += r[j] * b[j]; return v; };
  }
  function r2Of(ys, f, xs) {
    const m = mean(ys);
    let ssr = 0, tss = 0;
    for (let i = 0; i < ys.length; i++) { const e = ys[i] - f(xs[i]); ssr += e * e; tss += (ys[i] - m) ** 2; }
    return 1 - ssr / tss;
  }
  function rmseOf(ys, f, xs) {
    let s = 0;
    for (let i = 0; i < ys.length; i++) s += (ys[i] - f(xs[i])) ** 2;
    return Math.sqrt(s / ys.length);
  }
  // a curve drawn only where it stays inside [lo, hi]: separate pieces, never a jump across the gap
  function curve(P, f, x0, x1, cls, layer, lo, hi) {
    const pts = [];
    let run = [];
    for (let k = 0; k <= 400; k++) {
      const x = x0 + ((x1 - x0) * k) / 400, y = f(x);
      if (Number.isFinite(y) && y >= lo && y <= hi) run.push([x, y]);
      else { if (run.length > 1) pts.push(run); run = []; }
    }
    if (run.length > 1) pts.push(run);
    pts.forEach((r) => P.path(r, cls, layer));
  }
  const erf = (x) => {            // Abramowitz-Stegun 7.1.26
    const t = 1 / (1 + 0.3275911 * Math.abs(x));
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return x >= 0 ? y : -y;
  };
  const Phi = (z) => 0.5 * (1 + erf(z / Math.SQRT2));
  const pct = (v) => fmt(100 * v, 1) + "%";

  /* ============ 1. A line, or an S-curve, through the Titanic's 0's and 1's (modes: line, flaw, logit, try) ============ */
  W.lpm = function (root) {
    const T = window.A6.titanic, mode = root.dataset.mode || "try", tryIt = mode === "try";
    const lpm = (x) => T.lpm[0] + T.lpm[1] * x;
    const logit = (x) => 1 / (1 + Math.exp(-(T.logit[0] + T.logit[1] * x)));
    const probit = (x) => Phi(T.probit[0] + T.probit[1] * x);
    const fmax = Math.max(...T.fare), cross = (1 - T.lpm[0]) / T.lpm[1];
    const J = rng(472), jit = T.surv.map(() => (J.u() - 0.5) * 0.09);
    // share that survived in fare groups (the conditional probability, estimated without any model)
    const edges = [0, 10, 20, 40, 80, 150, 270], bins = [];
    for (let k = 0; k < edges.length - 1; k++) {
      const ids = T.fare.map((f, i) => i).filter((i) => T.fare[i] >= edges[k] && T.fare[i] < edges[k + 1]);
      if (ids.length) bins.push({ x: mean(ids.map((i) => T.fare[i])), p: mean(ids.map((i) => T.surv[i])), n: ids.length });
    }
    let fare = 100, show = "both", showBins = true;
    const xMax = tryIt ? 500 : 270;
    if (!tryIt) root.classList.add("static");
    const ctr = h(`<div class="controls"></div>`), ro = h(`<div class="readout"></div>`);
    if (tryIt) {
      const sl = h(`<label>Fare $<input type="range" min="0" max="500" step="5" value="${fare}"><output>${fare}</output></label>`);
      sl.querySelector("input").addEventListener("input", (e) => { fare = +e.target.value; sl.querySelector("output").textContent = fare; draw(); });
      const cb = h(`<label class="chk"><input type="checkbox" checked> share survived by fare group</label>`);
      cb.querySelector("input").addEventListener("change", (e) => { showBins = e.target.checked; draw(); });
      ctr.append(sl, seg([["lpm", "Line (LPM)"], ["logit", "S-curve (logit)"], ["both", "Both"]], show, (v) => { show = v; draw(); }), cb);
    }
    const title = { line: "Survived (1) or not (0), and the fare paid: 884 passengers", flaw: "The LPM line passes 1 at a fare of $231",
      logit: "The line and the logit S-curve", try: "Survived (1) or not (0), and the fare paid" }[mode];
    const { charts, hosts } = frame(root, [title]);
    root.append(ctr, charts, ro);
    const P = new Plot(hosts[0], { w: tryIt ? 760 : 560, h: tryIt ? 340 : 330, m: { t: 14, r: 16, b: 46, l: 54 }, x: [0, xMax], y: [-0.15, 1.25] });
    function draw() {
      ["back", "main", "front", "top"].forEach((k) => P.clear(k));
      P.axes({ xlab: "Fare ($)", ylab: "Survived", xf: (v) => fmt(v, 0), yf: (v) => fmt(v, 2), yt: [0, 0.25, 0.5, 0.75, 1] });
      if (tryIt) {
        const x0 = P.sx(fmax), y0 = P.sy(1.25);
        el("rect", { x: x0, y: y0, width: P.sx(xMax) - x0, height: P.sy(-0.15) - y0, class: "beyond" }, P.g.back);
        P.text(fmax + 6, 0.6, "beyond the highest fare in the data", { "text-anchor": "start", class: "lbl" }, "back");
      }
      if (mode === "line") {          // the empty band between the two rows of dots (lit up by a cue)
        const ya = P.sy(0.92), yb = P.sy(0.08);
        el("rect", { x: P.sx(0), y: ya, width: P.sx(xMax) - P.sx(0), height: yb - ya, class: "gapzone" }, P.g.back);
      }
      if (mode === "flaw") {
        const y1 = P.sy(1), y0 = P.sy(1.25);
        el("rect", { x: P.sx(0), y: y0, width: P.sx(xMax) - P.sx(0), height: y1 - y0, class: "zone" }, P.g.back);
        P.text(8, 1.17, "a probability above 1?", { "text-anchor": "start" }, "top");
      }
      P.line(0, 0, xMax, 0, "ref", "back");
      P.line(0, 1, xMax, 1, "ref", "back");
      T.fare.forEach((f, i) => P.dot(f, T.surv[i] + jit[i], 2.4, "dot-surv"));
      const wantL = !tryIt || show !== "logit", wantS = mode === "logit" || (tryIt && show !== "lpm");
      if (wantL) curve(P, lpm, 0, xMax, "lpm", "front", -0.15, 1.25);
      if (wantS) curve(P, logit, 0, xMax, "logit", "front", -0.15, 1.25);
      if (tryIt && show === "both") curve(P, probit, 0, xMax, "probit", "front", -0.15, 1.25);
      if (mode === "flaw") { P.vline(cross, "truth", `$${fmt(cross, 0)}`, "front"); }
      if (mode === "line" || mode === "flaw") P.text(150, lpm(150) + 0.08, "the OLS line", { "text-anchor": "middle" }, "top");
      if (mode === "logit") { P.text(262, 1.18, "line (LPM)", { "text-anchor": "end" }, "top"); P.text(262, 0.8, "S-curve (logit)", { "text-anchor": "end" }, "top"); }
      if (tryIt && showBins) bins.forEach((b) => P.dot(b.x, b.p, 5.5, "dot-bin", "top"));
      if (tryIt) {
        P.vline(fare, "pick", "", "front");
        if (wantL && lpm(fare) <= 1.25) P.dot(fare, lpm(fare), 5, "dot-truth", "top");
        if (wantS) P.dot(fare, logit(fare), 5, "dot-est", "top");
        const L = lpm(fare), S = logit(fare);
        ro.innerHTML = `<span>Fare <b>$${fmt(fare, 0)}</b></span>` +
          (wantL ? `<span><span style="color:var(--c-est)">━ LPM</span>: <b>${fmt(L, 3)}</b>${L > 1 ? " (above 1!)" : ""}</span>` : "") +
          (wantS ? `<span><span style="color:var(--brand)">━ logit</span>: <b>${fmt(S, 3)}</b></span>` : "") +
          (show === "both" ? `<span>╌ probit: <b>${fmt(probit(fare), 3)}</b></span>` : "") +
          (fare > fmax ? `<span>no passenger paid this much: both models extrapolate</span>` : "");
      }
    }
    draw();
  };

  /* ============ 2. Three shapes for test scores and district income ============ */
  W.forms = function (root) {
    const S = window.A6.school, xs = S.inc, ys = S.score;
    const models = { linear: fitModel(xs, ys, { deg: 1 }), quadratic: fitModel(xs, ys, { deg: 2 }), log: fitModel(xs, ys, { log: true }) };
    const r2 = {}; for (const k in models) r2[k] = r2Of(ys, models[k], xs);
    // the quadratic's peak (where its slope is zero)
    let peak = 0, best = -Infinity;
    for (let x = 5; x <= 60; x += 0.01) { const v = models.quadratic(x); if (v > best) { best = v; peak = x; } }
    let model = "quadratic", inc = 15;
    const ctr = h(`<div class="controls"></div>`), ro = h(`<div class="readout"></div>`);
    const sl = h(`<label>District income ($1,000s) <input type="range" min="6" max="60" step="0.5" value="${inc}"><output>${inc}</output></label>`);
    sl.querySelector("input").addEventListener("input", (e) => { inc = +e.target.value; sl.querySelector("output").textContent = inc; draw(); });
    ctr.append(seg([["linear", "Line"], ["quadratic", "Quadratic"], ["log", "Log"]], model, (v) => { model = v; draw(); }), sl);
    const { charts, hosts } = frame(root, ["Test score and income of 420 California districts"]);
    root.append(ctr, charts, ro);
    const P = new Plot(hosts[0], { w: 760, h: 330, m: { t: 14, r: 16, b: 46, l: 58 }, x: [0, 60], y: [600, 720] });
    function draw() {
      ["back", "main", "front", "top"].forEach((k) => P.clear(k));
      P.axes({ xlab: "Income per person ($1,000s)", ylab: "Test score", xf: (v) => fmt(v, 0), yf: (v) => fmt(v, 0) });
      xs.forEach((x, i) => P.dot(x, ys[i], 2.6, "dot-sample"));
      const f = models[model];
      curve(P, f, 5, 60, "fitc", "front", 600, 720);
      if (model === "quadratic") P.vline(peak, "truth", `turns down at $${fmt(peak, 1)}K`, "front");
      P.vline(inc, "pick", "", "front");
      P.dot(inc, f(inc), 5.5, "dot-est", "top");
      const eff = f(inc + 1) - f(inc);
      ro.innerHTML = `<span>Predicted score at $${fmt(inc, 1)}K: <b>${fmt(f(inc), 1)}</b></span>` +
        `<span>Effect of $1,000 more: <b>${eff >= 0 ? "+" : "−"}${fmt(Math.abs(eff), 2)}</b> points</span>` +
        `<span>R²: <b>${fmt(r2[model], 3)}</b></span>` +
        (inc > 55.3 ? `<span>beyond the richest district: the shape decides, not the data</span>` : "");
    }
    draw();
  };

  /* ============ 3. Overfit a polynomial: R² in the sample vs. on the other districts ============ */
  W.overfit = function (root) {
    const S = window.A6.school, N = S.inc.length;
    let n = 50, deg = 1, showLog = false, train = [], rest = [], fits = [], logFit = null;
    let G = R, first = window.A6.first50;   // the first sample: the 50 districts of the table on the previous slide
    function draw_sample() {
      if (first && n === first.length) {
        const inTrain = new Set(first);
        train = first.slice(); rest = S.inc.map((_, i) => i).filter((i) => !inTrain.has(i));
        first = null;
      } else {
        const idx = Array.from({ length: N }, (_, i) => i);
        for (let i = N - 1; i > 0; i--) { const j = Math.floor(G.u() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
        train = idx.slice(0, n); rest = idx.slice(n);
      }
      const tx = train.map((i) => S.inc[i]), ty = train.map((i) => S.score[i]);
      const rx = rest.map((i) => S.inc[i]), ry = rest.map((i) => S.score[i]);
      fits = [];
      for (let d = 1; d <= 10; d++) {
        const f = fitModel(tx, ty, { deg: d });
        fits.push({ f, rIn: r2Of(ty, f, tx), rOut: r2Of(ry, f, rx) });
      }
      const f = fitModel(tx, ty, { log: true });
      logFit = { f, rIn: r2Of(ty, f, tx), rOut: r2Of(ry, f, rx) };
    }
    const ctr = h(`<div class="controls"></div>`), ro = h(`<div class="readout"></div>`);
    const sl = h(`<label>Degree of the polynomial <input type="range" min="1" max="10" step="1" value="${deg}"><output>${deg}</output></label>`);
    sl.querySelector("input").addEventListener("input", (e) => { deg = +e.target.value; sl.querySelector("output").textContent = deg; draw(); });
    const cb = h(`<label class="chk"><input type="checkbox"> compare: the log model</label>`);
    cb.querySelector("input").addEventListener("change", (e) => { showLog = e.target.checked; draw(); });
    const nb = button("Draw a new sample", "btn-new", () => { draw_sample(); draw(); });
    ctr.append(sl, h(`<span>Districts used to estimate</span>`), seg([[25, "25"], [50, "50"], [100, "100"]], n, (v) => { n = v; draw_sample(); draw(); }), nb, cb);
    const { charts, hosts } = frame(root, ["The curve, estimated on the dark dots", "R² for every degree"]);
    root.append(ctr, charts, ro);
    const P = new Plot(hosts[0], { w: 480, h: 310, m: { t: 14, r: 12, b: 46, l: 54 }, x: [0, 60], y: [590, 720] });
    const Q = new Plot(hosts[1], { w: 400, h: 310, m: { t: 14, r: 14, b: 46, l: 50 }, x: [0.5, 10.5], y: [-0.5, 1] });
    function draw() {
      ["back", "main", "front", "top"].forEach((k) => { P.clear(k); Q.clear(k); });
      P.axes({ xlab: "Income ($1,000s)", ylab: "Test score", xf: (v) => fmt(v, 0), yf: (v) => fmt(v, 0) });
      rest.forEach((i) => P.dot(S.inc[i], S.score[i], 2.2, "dot-new", "back"));
      train.forEach((i) => P.dot(S.inc[i], S.score[i], 3.4, "dot-train"));
      curve(P, fits[deg - 1].f, 3, 60, "fitc", "front", 590, 720);
      if (showLog) curve(P, logFit.f, 3, 60, "fitc2", "front", 590, 720);
      Q.axes({ xlab: "Degree", ylab: "R²", xt: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], xf: (v) => v, yf: (v) => fmt(v, 1), yt: [-0.5, 0, 0.5, 1] });
      Q.line(0.5, 0, 10.5, 0, "ref", "back");
      const clip = (v) => Math.max(-0.5, Math.min(1, v));
      Q.path(fits.map((r, k) => [k + 1, clip(r.rIn)]), "r2-train");
      Q.path(fits.map((r, k) => [k + 1, clip(r.rOut)]), "r2-new");
      fits.forEach((r, k) => {
        Q.dot(k + 1, clip(r.rIn), 3.5, "pt-train");
        Q.dot(k + 1, clip(r.rOut), 3.5, "pt-new");
        if (r.rOut < -0.5) Q.text(k + 1, -0.44, "↓", { "text-anchor": "middle" }, "top");
      });
      if (showLog) { Q.line(0.5, clip(logFit.rIn), 10.5, clip(logFit.rIn), "fitc2", "back"); Q.line(0.5, clip(logFit.rOut), 10.5, clip(logFit.rOut), "fitc2", "back"); }
      Q.vline(deg, "pick", "", "front");
      Q.text(10.3, 0.93, "in the sample", { "text-anchor": "end", class: "lbl" }, "top");
      Q.text(10.3, -0.3, "on new data (↓ = far below)", { "text-anchor": "end", class: "lbl" }, "top");
      const r = fits[deg - 1], show = (v) => (v < -1000 ? "−" + fmt(-v / 1e6 >= 1 ? -v / 1e6 : -v, 0) + (-v / 1e6 >= 1 ? " million" : "") : (v < 0 ? "−" : "") + fmt(Math.abs(v), 3));
      ro.innerHTML = `<span>Degree <b>${deg}</b></span><span>R² on the ${n} dark dots: <b>${fmt(r.rIn, 3)}</b></span>` +
        `<span>R² on the other ${N - n}: <b>${show(r.rOut)}</b></span>` +
        (showLog ? `<span>log model: <b>${fmt(logFit.rIn, 3)}</b> and <b>${fmt(logFit.rOut, 3)}</b></span>` : "");
    }
    draw_sample();
    draw();
  };

  /* ============ 4. Five-fold cross-validation, one fold at a time ============ */
  W.kfold = function (root) {
    const S = window.A6.school, folds = window.A6.folds, K = folds.length;
    const specs = [["linear", "Line", { deg: 1 }], ["quadratic", "Quadratic", { deg: 2 }], ["deg4", "Degree 4", { deg: 4 }], ["deg8", "Degree 8", { deg: 8 }], ["log", "Log", { log: true }]];
    const res = {};
    specs.forEach(([key, , spec]) => {
      res[key] = folds.map((test) => {
        const inTest = new Set(test), tr = S.inc.map((_, i) => i).filter((i) => !inTest.has(i));
        const f = fitModel(tr.map((i) => S.inc[i]), tr.map((i) => S.score[i]), spec);
        return { f, test, rmse: rmseOf(test.map((i) => S.score[i]), f, test.map((i) => S.inc[i])), mse: 0 };
      });
      res[key].forEach((r) => (r.mse = r.rmse * r.rmse));
      res[key].cv = Math.sqrt(mean(res[key].map((r) => r.mse)));
    });
    let model = "linear", fold = 0, done = new Set([0]);
    const ctr = h(`<div class="controls"></div>`);
    const nextB = button("Next fold →", "btn-next", () => { fold = (fold + 1) % K; done.add(fold); draw(); });
    const allB = button("Show all 5", "btn-all", () => { for (let k = 0; k < K; k++) done.add(k); draw(); });
    ctr.append(seg(specs.map(([k, l]) => [k, l]), model, (v) => { model = v; fold = 0; done = new Set([0]); draw(); }), nextB, allB);
    const { charts, hosts } = frame(root, ["Round: estimate on the blue dots, predict the orange circles", "Cross-validated RMSE of each model"]);
    const tab = h(`<div class="readout"></div>`);
    root.append(ctr, charts, tab);
    const P = new Plot(hosts[0], { w: 480, h: 300, m: { t: 14, r: 12, b: 46, l: 54 }, x: [0, 60], y: [590, 720] });
    const B = new Plot(hosts[1], { w: 400, h: 300, m: { t: 14, r: 40, b: 46, l: 84 }, x: [0, 20], y: [0, specs.length] });
    function draw() {
      ["back", "main", "front", "top"].forEach((k) => { P.clear(k); B.clear(k); });
      const R5 = res[model], cur = R5[fold], inTest = new Set(cur.test);
      P.axes({ xlab: "Income ($1,000s)", ylab: "Test score", xf: (v) => fmt(v, 0), yf: (v) => fmt(v, 0) });
      S.inc.forEach((x, i) => { if (!inTest.has(i)) P.dot(x, S.score[i], 2.4, "dot-train"); });
      cur.test.forEach((i) => P.dot(S.inc[i], S.score[i], 3.6, "dot-test", "front"));
      curve(P, cur.f, 3, 60, "fitc", "front", 590, 720);
      // the bars: CV RMSE of every model (capped at 20 on the axis)
      B.axes({ xlab: "RMSE (test-score points)", noY: true, xt: [0, 5, 10, 15, 20], xf: (v) => fmt(v, 0) });
      specs.forEach(([key, label], k) => {
        const y = specs.length - k - 0.5, v = res[key].cv, x1 = B.sx(Math.min(v, 20));
        el("rect", { x: B.sx(0), y: B.sy(y + 0.32), width: x1 - B.sx(0), height: B.sy(y - 0.32) - B.sy(y + 0.32), class: "bar-cv" + (key === model ? " on" : "") }, B.g.main);
        el("text", { x: B.sx(0) - 6, y: B.sy(y) + 4, "text-anchor": "end" }, B.g.top).textContent = label;
        el("text", { x: x1 + 4, y: B.sy(y) + 4, "text-anchor": "start" }, B.g.top).textContent = v > 20 ? fmt(v, 1) + " →" : fmt(v, 2);
      });
      const rows = R5.map((r, k) => `<td class="num${k === fold ? " cue-now" : ""}" style="${k === fold ? "font-weight:700;color:var(--c-est)" : ""}">${done.has(k) ? fmt(r.rmse, 1) : "?"}</td>`).join("");
      const all = done.size === K;
      tab.innerHTML = `<table class="t small"><thead><tr><th>Left-out fold</th>${R5.map((_, k) => `<th class="num">${k + 1}</th>`).join("")}<th class="num">average (CV RMSE)</th></tr></thead>` +
        `<tbody><tr><td>RMSE in the left-out fold</td>${rows}<td class="num"><b>${all ? fmt(R5.cv, 2) : "…"}</b></td></tr></tbody></table>`;
    }
    draw();
  };
})();
