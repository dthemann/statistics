/* Statistics Visual Lab — small canvas chart layer and DOM helpers.
   No dependencies. Colours come from the CSS custom properties defined in course.css,
   so charts follow the light / dark theme of the page. */
(function (root) {
"use strict";
const SVL = root.SVL = root.SVL || {};

/* ------------------------------------------------------------------ DOM + formatting helpers */
SVL.el = function (tag, attrs, kids) {
  const e = document.createElement(tag);
  if (attrs) for (const k in attrs) {
    const v = attrs[k]; if (v == null || v === false) continue;
    if (k === "class") e.className = v; else if (k === "text") e.textContent = v; else if (k === "html") e.innerHTML = v;
    else if (k.startsWith("on") && typeof v === "function") e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? "" : v);
  }
  if (kids != null) (Array.isArray(kids) ? kids : [kids]).forEach(c => { if (c != null) e.append(c.nodeType ? c : document.createTextNode(c)); });
  return e;
};
/** number with fixed decimals and thousands separators */
SVL.fmt = function (v, d = 2) {
  if (v == null || Number.isNaN(v)) return "–"; if (!Number.isFinite(v)) return v > 0 ? "∞" : "−∞";
  const s = Math.abs(v).toFixed(d), parts = s.split("."); parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return (v < 0 && Number(s) !== 0 ? "−" : "") + parts.join(".");
};
SVL.pct = (v, d = 1) => SVL.fmt(100 * v, d) + " %";
/** p-values and other small probabilities */
SVL.pval = v => (v == null || Number.isNaN(v) ? "–" : v < 0.0001 ? "< 0.0001" : v < 0.001 ? SVL.fmt(v, 4) : SVL.fmt(v, 3));
/** "p = 0.012" or "p < 0.0001", for use in sentences */
SVL.peq = v => (v < 0.0001 ? "p < 0.0001" : "p = " + SVL.pval(v));
SVL.sig = function (v, n = 3) { if (!Number.isFinite(v)) return SVL.fmt(v); if (v === 0) return "0"; const d = Math.max(0, n - 1 - Math.floor(Math.log10(Math.abs(v)))); return SVL.fmt(v, Math.min(d, 8)); };
function niceStep(span, target) { const raw = span / target, mag = Math.pow(10, Math.floor(Math.log10(raw))), nrm = raw / mag; return (nrm < 1.5 ? 1 : nrm < 3 ? 2 : nrm < 7 ? 5 : 10) * mag; }
SVL.ticks = function (lo, hi, target = 6) {
  if (!(hi > lo)) return [lo]; const step = niceStep(hi - lo, target), out = [];
  for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + step * 1e-9; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : +v.toPrecision(12));
  return out;
};
function tickFormatter(ticks) {
  if (ticks.length < 2) return v => SVL.sig(v);
  const step = Math.abs(ticks[1] - ticks[0]), big = Math.max(Math.abs(ticks[0]), Math.abs(ticks[ticks.length - 1]));
  if (big >= 10000) return v => { const a = Math.abs(v); return (v < 0 ? "−" : "") + (a >= 1e6 ? +(a / 1e6).toPrecision(3) + "M" : a >= 1e3 ? +(a / 1e3).toPrecision(3) + "K" : String(a)); };
  const d = Math.max(0, Math.min(6, -Math.floor(Math.log10(step) + 1e-9)));
  return v => SVL.fmt(v, d);
}

/* ------------------------------------------------------------------ theme colours */
const cssCache = {};
const KEYS = { blue: "--s1", orange: "--s2", aqua: "--s3", yellow: "--s4", magenta: "--s5", green: "--s6", violet: "--s7", red: "--s8",
  ink: "--ink", ink2: "--ink-2", grid: "--grid", axis: "--axis", surface: "--surface", mute: "--mute", accent: "--accent" };
SVL.SERIES = ["blue", "orange", "aqua", "yellow", "magenta", "green", "violet", "red"];
SVL.SHAPES = ["circle", "square", "triangle", "diamond", "cross", "circle", "square", "triangle"];
SVL.color = function (key) {
  const name = KEYS[key] || key; if (!name.startsWith("--")) return name;
  if (!(name in cssCache)) cssCache[name] = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return cssCache[name] || "#888";
};
SVL.rgba = function (key, a) {
  const c = SVL.color(key); if (c[0] !== "#") return c;
  let h = c.slice(1); if (h.length === 3) h = h.split("").map(x => x + x).join("");
  const n = parseInt(h, 16); return "rgba(" + (n >> 16 & 255) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a + ")";
};
SVL.resetColors = function () { for (const k in cssCache) delete cssCache[k]; };
SVL.reducedMotion = () => root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ Plot */
class Plot {
  constructor(host, opts) {
    this.o = Object.assign({ height: 260 }, opts);
    this.host = host; host.classList.add("plot");
    if (this.o.title) host.append(SVL.el("div", { class: "plot-title", html: this.o.title }));
    this.legendEl = SVL.el("div", { class: "plot-legend" }); host.append(this.legendEl);
    this.wrap = SVL.el("div", { class: "plot-wrap", tabindex: "0", role: "img", "aria-label": this.o.label || this.o.plainTitle || "Chart" });
    this.wrap.style.height = this.o.height + "px";
    this.canvas = SVL.el("canvas"); this.over = SVL.el("canvas", { class: "plot-over" }); this.tip = SVL.el("div", { class: "plot-tip", hidden: true });
    this.wrap.append(this.canvas, this.over, this.tip); host.append(this.wrap);
    this.ctx = this.canvas.getContext("2d"); this.octx = this.over.getContext("2d");
    this.w = 0; this.h = this.o.height; this.m = { l: 48, r: 16, t: 12, b: 36 }; this.xd = [0, 1]; this.yd = [0, 1];
    this._hover = null; this._drag = null; this._click = null; this._active = null; this.onResize = null;
    this._bind();
    if (root.ResizeObserver) { this.ro = new ResizeObserver(() => { if (this.resize() && this.onResize) this.onResize(); }); this.ro.observe(this.wrap); }
    this.resize();
  }
  resize() {
    const w = Math.floor(this.wrap.clientWidth); if (!w) return false;
    const dpr = Math.min(root.devicePixelRatio || 1, 3); if (w === this.w && dpr === this.dpr) return false;
    this.w = w; this.dpr = dpr;
    for (const c of [this.canvas, this.over]) { c.width = Math.round(w * dpr); c.height = Math.round(this.h * dpr); c.style.width = w + "px"; c.style.height = this.h + "px"; }
    return true;
  }
  /* ---- frame: clear, scales, grid, axes.  xd / yd are [min, max] in data units. */
  begin(xd, yd, o = {}) {
    if (!this.w) this.resize();
    const c = this.ctx; this.fo = o; this.xd = xd; this.yd = yd; this.xlog = !!o.xlog; this.ylog = !!o.ylog;
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); c.clearRect(0, 0, this.w, this.h);
    this.font = (s = 12, wgt = 400) => wgt + " " + s + "px " + (SVL.color("--font-ui") || "system-ui, sans-serif");
    const mkx = d => o.xticks || (this.xlog ? this._logTicks(d) : SVL.ticks(d[0], d[1], o.xn || Math.max(3, Math.min(8, Math.floor(this.w / 90)))));
    const mky = d => (o.yaxis === false ? [] : (o.yticks || (this.ylog ? this._logTicks(d) : SVL.ticks(d[0], d[1], o.yn || Math.max(3, Math.floor(this.h / 55))))));
    let xt = mkx(xd), yt = mky(yd), xf = o.xfmt || tickFormatter(xt), yf = o.yfmt || tickFormatter(yt);
    c.font = this.font(11.5); let ml = 14; yt.forEach(t => { ml = Math.max(ml, c.measureText(yf(t)).width + 14); });
    let xl = o.xlabel ? [o.xlabel] : [];
    if (o.xlabel) { c.font = this.font(12); if (c.measureText(o.xlabel).width > this.w - 12) { const mid = o.xlabel.length / 2; let cut = -1; for (let i = 0; i < o.xlabel.length; i++) if (o.xlabel[i] === " " && (cut < 0 || Math.abs(i - mid) < Math.abs(cut - mid))) cut = i; if (cut > 0) xl = [o.xlabel.slice(0, cut), o.xlabel.slice(cut + 1)]; } c.font = this.font(11.5); }
    this.m = { l: o.ml != null ? o.ml : Math.ceil(ml), r: o.mr != null ? o.mr : 16, t: (o.ylabel ? 26 : 12) + (o.mt || 0), b: o.xaxis === false ? 10 : (xl.length ? 31 + 15 * xl.length : 28) };
    const { l, r, t, b } = this.m, W = this.w, H = this.h; this.pw = W - l - r; this.ph = H - t - b;
    /* equal: one data unit is equally long on both axes.
       "fit": both requested ranges stay fully visible; the axis that has room to spare is widened around its centre.
       true:  the x range is kept and the y range starts at yd[0] and runs as far as the plot height allows (for pictures that sit on a baseline). */
    if (o.equal === "fit") {
      const u = Math.min(this.pw / (xd[1] - xd[0]), this.ph / (yd[1] - yd[0])), xs = this.pw / u, ys = this.ph / u, xm = (xd[0] + xd[1]) / 2, ym = (yd[0] + yd[1]) / 2;
      this.xd = [xm - xs / 2, xm + xs / 2]; this.yd = [ym - ys / 2, ym + ys / 2];
      xt = mkx(this.xd); yt = mky(this.yd); xf = o.xfmt || tickFormatter(xt); yf = o.yfmt || tickFormatter(yt);
    } else if (o.equal) this.yd = [yd[0], yd[0] + (xd[1] - xd[0]) * this.ph / this.pw];
    c.lineWidth = 1; c.strokeStyle = SVL.color("grid");
    if (o.grid !== false) yt.forEach(v => { const y = Math.round(this.Y(v)) + 0.5; if (y < t - 1 || y > H - b + 1) return; c.beginPath(); c.moveTo(l, y); c.lineTo(W - r, y); c.stroke(); });
    if (o.xgrid) xt.forEach(v => { const x = Math.round(this.X(v)) + 0.5; if (x < l - 1 || x > W - r + 1) return; c.beginPath(); c.moveTo(x, t); c.lineTo(x, H - b); c.stroke(); });
    c.fillStyle = SVL.color("ink2"); c.textBaseline = "middle"; c.textAlign = "right";
    yt.forEach(v => { const y = this.Y(v); if (y < t - 2 || y > H - b + 2) return; c.fillText(yf(v), l - 8, y); });
    if (o.xaxis !== false) {
      c.strokeStyle = SVL.color("axis"); c.beginPath(); c.moveTo(l, H - b + 0.5); c.lineTo(W - r, H - b + 0.5); c.stroke();
      c.textAlign = "center"; c.textBaseline = "top"; let last = -1e9;
      xt.forEach((v, i) => { const x = this.X(v); if (x < l - 2 || x > W - r + 2) return; const s = o.xnames ? o.xnames[i] : xf(v), tw = c.measureText(s).width; if (x - tw / 2 < last + 6) return; c.fillText(s, x, H - b + 7); last = x + tw / 2; });
      if (xl.length) { c.font = this.font(12); const cx = xl.length > 1 || c.measureText(xl[0]).width > this.pw ? W / 2 : l + this.pw / 2; xl.forEach((ln, i) => c.fillText(ln, cx, H - 4 - 15 * (xl.length - i))); }
    }
    if (o.ylabel) { c.font = this.font(12); c.textAlign = "left"; c.textBaseline = "top"; c.fillStyle = SVL.color("ink2"); c.fillText(o.ylabel, Math.min(l, 8), 4); }
    this._clearOver();
    return this;
  }
  _logTicks(d) { const out = []; for (let e = Math.ceil(Math.log10(d[0]) - 1e-9); e <= Math.floor(Math.log10(d[1]) + 1e-9); e++) out.push(Math.pow(10, e)); return out; }
  X(v) { const [a, b] = this.xd; return this.m.l + (this.xlog ? (Math.log(v) - Math.log(a)) / (Math.log(b) - Math.log(a)) : (v - a) / (b - a)) * this.pw; }
  Y(v) { const [a, b] = this.yd; return this.m.t + (1 - (this.ylog ? (Math.log(Math.max(v, 1e-300)) - Math.log(a)) / (Math.log(b) - Math.log(a)) : (v - a) / (b - a))) * this.ph; }
  invX(px) { const [a, b] = this.xd, f = (px - this.m.l) / this.pw; return this.xlog ? Math.exp(Math.log(a) + f * (Math.log(b) - Math.log(a))) : a + f * (b - a); }
  invY(py) { const [a, b] = this.yd, f = 1 - (py - this.m.t) / this.ph; return this.ylog ? Math.exp(Math.log(a) + f * (Math.log(b) - Math.log(a))) : a + f * (b - a); }
  _clip(fn, pad = 1) { const c = this.ctx; c.save(); c.beginPath(); c.rect(this.m.l - pad, this.m.t - Math.max(6, pad), this.pw + 2 * pad, this.ph + Math.max(6, pad) + pad); c.clip(); fn(c); c.restore(); }
  /* ---- marks */
  line(xs, ys, o = {}) {
    this._clip(c => { c.lineWidth = o.width || 2; c.strokeStyle = SVL.rgba(o.color || "blue", o.alpha == null ? 1 : o.alpha); c.lineJoin = "round"; c.lineCap = "round"; if (o.dash) c.setLineDash(o.dash);
      c.beginPath(); let pen = false; for (let i = 0; i < xs.length; i++) { const y = ys[i]; if (y == null || Number.isNaN(y)) { pen = false; continue; } const px = this.X(xs[i]), py = this.Y(y); if (pen) c.lineTo(px, py); else { c.moveTo(px, py); pen = true; } } c.stroke(); });
    return this;
  }
  fn(f, a, b, o = {}) { const n = o.n || 240, xs = [], ys = []; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; xs.push(x); ys.push(f(x)); } return o.fill ? this.area(xs, ys, o) : this.line(xs, ys, o); }
  step(xs, ys, o = {}) { const X2 = [], Y2 = []; for (let i = 0; i < xs.length; i++) { if (i > 0) { X2.push(xs[i]); Y2.push(ys[i - 1]); } X2.push(xs[i]); Y2.push(ys[i]); } if (o.to != null) { X2.push(o.to); Y2.push(ys[ys.length - 1]); } return this.line(X2, Y2, o); }
  area(xs, ys, o = {}) {
    const base = o.base == null ? Math.max(0, this.yd[0]) : o.base;
    this._clip(c => { c.fillStyle = SVL.rgba(o.color || "blue", o.alpha == null ? 0.12 : o.alpha); c.beginPath(); c.moveTo(this.X(xs[0]), this.Y(base)); for (let i = 0; i < xs.length; i++) c.lineTo(this.X(xs[i]), this.Y(ys[i])); c.lineTo(this.X(xs[xs.length - 1]), this.Y(base)); c.closePath(); c.fill(); });
    return this;
  }
  band(xs, lo, hi, o = {}) {
    this._clip(c => { c.fillStyle = SVL.rgba(o.color || "blue", o.alpha == null ? 0.14 : o.alpha); c.beginPath(); for (let i = 0; i < xs.length; i++) c.lineTo(this.X(xs[i]), this.Y(hi[i])); for (let i = xs.length - 1; i >= 0; i--) c.lineTo(this.X(xs[i]), this.Y(lo[i])); c.closePath(); c.fill(); });
    return this;
  }
  /** vertical bars from the baseline. w is the bar width in data units; colours may be an array (one per bar). */
  bars(xs, hs, o = {}) {
    const base = o.base == null ? 0 : o.base, w = o.w == null ? 1 : o.w;
    this._clip(c => { for (let i = 0; i < xs.length; i++) {
      const col = Array.isArray(o.color) ? o.color[i] : (o.color || "blue"); let x0 = this.X(xs[i] - w / 2), x1 = this.X(xs[i] + w / 2);
      const full = x1 - x0, gap = o.gap != null ? o.gap : full > 9 ? 2 : full > 4 ? 1 : 0; let bw = full - gap; if (o.maxw && bw > o.maxw) bw = o.maxw; const cx = (x0 + x1) / 2; x0 = cx - bw / 2;
      const y0 = this.Y(base), y1 = this.Y(hs[i]); if (Math.abs(y1 - y0) < 0.4) continue;
      c.fillStyle = SVL.rgba(col, Array.isArray(o.alpha) ? o.alpha[i] : (o.alpha == null ? 0.9 : o.alpha)); const r = Math.min(o.radius == null ? 3 : o.radius, bw / 2, Math.abs(y1 - y0));
      c.beginPath(); if (y1 < y0) { c.moveTo(x0, y0); c.lineTo(x0, y1 + r); c.quadraticCurveTo(x0, y1, x0 + r, y1); c.lineTo(x0 + bw - r, y1); c.quadraticCurveTo(x0 + bw, y1, x0 + bw, y1 + r); c.lineTo(x0 + bw, y0); }
      else { c.moveTo(x0, y0); c.lineTo(x0, y1 - r); c.quadraticCurveTo(x0, y1, x0 + r, y1); c.lineTo(x0 + bw - r, y1); c.quadraticCurveTo(x0 + bw, y1, x0 + bw, y1 - r); c.lineTo(x0 + bw, y0); }
      c.closePath(); c.fill(); } });
    return this;
  }
  /** histogram from SVLStats.hist(); density = true scales bars so that the total area is 1 */
  hist(h, o = {}) {
    const n = h.counts.reduce((a, b) => a + b, 0) || 1, mids = h.counts.map((_, i) => (h.edges[i] + h.edges[i + 1]) / 2);
    return this.bars(mids, h.counts.map(v => (o.density ? v / (n * h.width) : o.share ? v / n : v)), Object.assign({ w: h.width, radius: 2 }, o));
  }
  dots(xs, ys, o = {}) {
    const r = o.r || 4, shape = o.shape || "circle";
    this._clip(c => { for (let i = 0; i < xs.length; i++) {
      if (ys[i] == null || Number.isNaN(ys[i])) continue; const px = this.X(xs[i]), py = this.Y(ys[i]), col = Array.isArray(o.color) ? o.color[i] : (o.color || "blue"), sh = Array.isArray(shape) ? shape[i] : shape, rr = Array.isArray(o.r) ? o.r[i] : r;
      c.beginPath();
      if (sh === "square") c.rect(px - rr * 0.9, py - rr * 0.9, rr * 1.8, rr * 1.8);
      else if (sh === "triangle") { c.moveTo(px, py - rr * 1.15); c.lineTo(px + rr * 1.1, py + rr * 0.85); c.lineTo(px - rr * 1.1, py + rr * 0.85); c.closePath(); }
      else if (sh === "diamond") { c.moveTo(px, py - rr * 1.25); c.lineTo(px + rr * 1.1, py); c.lineTo(px, py + rr * 1.25); c.lineTo(px - rr * 1.1, py); c.closePath(); }
      else if (sh === "cross") { const k = rr * 0.42; c.moveTo(px - k, py - rr); c.lineTo(px + k, py - rr); c.lineTo(px + k, py - k); c.lineTo(px + rr, py - k); c.lineTo(px + rr, py + k); c.lineTo(px + k, py + k); c.lineTo(px + k, py + rr); c.lineTo(px - k, py + rr); c.lineTo(px - k, py + k); c.lineTo(px - rr, py + k); c.lineTo(px - rr, py - k); c.lineTo(px - k, py - k); c.closePath(); }
      else c.arc(px, py, rr, 0, 2 * Math.PI);
      if (o.hollow) { c.lineWidth = 2; c.strokeStyle = SVL.rgba(col, o.alpha == null ? 1 : o.alpha); c.fillStyle = SVL.color("surface"); c.fill(); c.stroke(); }
      else { c.fillStyle = SVL.rgba(col, Array.isArray(o.alpha) ? o.alpha[i] : (o.alpha == null ? 0.85 : o.alpha)); c.fill(); if (o.ring !== false) { c.lineWidth = o.ringw || 1.5; c.strokeStyle = SVL.color("surface"); c.stroke(); } }
    } }, 9);
    return this;
  }
  /** area under the function f between a and b (clipped to the visible x range) */
  shade(f, a, b, o = {}) { a = Math.max(a, this.xd[0]); b = Math.min(b, this.xd[1]); if (!(b > a)) return this; const n = o.n || 120, xs = [], ys = []; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; xs.push(x); ys.push(f(x)); } return this.area(xs, ys, Object.assign({ alpha: 0.35 }, o)); }
  /** horizontal interval with end caps and an optional centre mark, e.g. a confidence interval */
  hbar(y, lo, hi, o = {}) { this._clip(c => { const py = this.Y(y), x0 = this.X(lo), x1 = this.X(hi), cap = o.cap == null ? 5 : o.cap; c.lineWidth = o.width || 2; c.strokeStyle = SVL.rgba(o.color || "ink", o.alpha == null ? 1 : o.alpha); c.lineCap = "round"; c.beginPath(); c.moveTo(x0, py); c.lineTo(x1, py); if (cap) { c.moveTo(x0, py - cap); c.lineTo(x0, py + cap); c.moveTo(x1, py - cap); c.lineTo(x1, py + cap); } c.stroke(); });
    if (o.mid != null) this.dots([o.mid], [y], { color: o.color || "ink", r: o.r || 4, shape: o.shape || "circle" }); return this; }
  vbar(x, lo, hi, o = {}) { this._clip(c => { const px = this.X(x), y0 = this.Y(lo), y1 = this.Y(hi), cap = o.cap == null ? 5 : o.cap; c.lineWidth = o.width || 2; c.strokeStyle = SVL.rgba(o.color || "ink", o.alpha == null ? 1 : o.alpha); c.lineCap = "round"; c.beginPath(); c.moveTo(px, y0); c.lineTo(px, y1); if (cap) { c.moveTo(px - cap, y0); c.lineTo(px + cap, y0); c.moveTo(px - cap, y1); c.lineTo(px + cap, y1); } c.stroke(); });
    if (o.mid != null) this.dots([x], [o.mid], { color: o.color || "ink", r: o.r || 4, shape: o.shape || "circle" }); return this; }
  /** horizontal box plot at height y (box half-height hh in data units of the y axis) from an array of values */
  boxh(y, vals, o = {}) {
    const st = root.SVLStats, s2 = st.sorted(vals), q1 = st.quantileSorted(s2, 0.25), q2 = st.quantileSorted(s2, 0.5), q3 = st.quantileSorted(s2, 0.75), iq = q3 - q1, lo = s2.find(v => v >= q1 - 1.5 * iq), hi = [...s2].reverse().find(v => v <= q3 + 1.5 * iq), hh = o.hh || 0.18, col = o.color || "blue";
    this.seg(lo, y, q1, y, { color: col, width: 2 }).seg(q3, y, hi, y, { color: col, width: 2 }).seg(lo, y - hh / 2, lo, y + hh / 2, { color: col, width: 2 }).seg(hi, y - hh / 2, hi, y + hh / 2, { color: col, width: 2 });
    this.rect(q1, y - hh, q3, y + hh, { color: col, alpha: 0.22, stroke: col }).seg(q2, y - hh, q2, y + hh, { color: "ink", width: 2.5 });
    const out = s2.filter(v => v < lo || v > hi); if (out.length) this.dots(out, out.map(() => y), { color: col, r: 3.5, hollow: true });
    return { q1, q2, q3, lo, hi, outliers: out };
  }
  seg(x0, y0, x1, y1, o = {}) { this._clip(c => { c.lineWidth = o.width || 1.5; c.strokeStyle = SVL.rgba(o.color || "ink2", o.alpha == null ? 1 : o.alpha); c.lineCap = "round"; if (o.dash) c.setLineDash(o.dash); c.beginPath(); c.moveTo(this.X(x0), this.Y(y0)); c.lineTo(this.X(x1), this.Y(y1)); c.stroke(); }); return this; }
  rect(x0, y0, x1, y1, o = {}) { this._clip(c => { const px = this.X(x0), py = this.Y(y1), w = this.X(x1) - px, h = this.Y(y0) - py; if (o.alpha !== 0) { c.fillStyle = SVL.rgba(o.color || "blue", o.alpha == null ? 0.15 : o.alpha); c.fillRect(px, py, w, h); } if (o.stroke) { c.lineWidth = 1.5; c.strokeStyle = SVL.rgba(o.stroke, 0.9); c.strokeRect(px, py, w, h); } }); return this; }
  vline(x, o = {}) { const c = this.ctx, px = Math.round(this.X(x)) + 0.5; if (px < this.m.l - 1 || px > this.w - this.m.r + 1) return this; c.save(); c.lineWidth = o.width || 1.5; c.strokeStyle = SVL.rgba(o.color || "ink", o.alpha == null ? 1 : o.alpha); if (o.dash !== false) c.setLineDash(o.dash || [5, 4]); c.beginPath(); c.moveTo(px, this.m.t - (o.label ? 2 : 0)); c.lineTo(px, this.h - this.m.b); c.stroke(); c.restore();
    if (o.label) this.textPx(px + (o.left ? -6 : 6), this.m.t + (o.dy || 4), o.label, { align: o.left ? "right" : "left", base: "top", color: "ink", halo: true, size: 11.5 }); return this; }
  hline(y, o = {}) { const c = this.ctx, py = Math.round(this.Y(y)) + 0.5; if (py < this.m.t - 1 || py > this.h - this.m.b + 1) return this; c.save(); c.lineWidth = o.width || 1.5; c.strokeStyle = SVL.rgba(o.color || "ink", o.alpha == null ? 1 : o.alpha); if (o.dash !== false) c.setLineDash(o.dash || [5, 4]); c.beginPath(); c.moveTo(this.m.l, py); c.lineTo(this.w - this.m.r, py); c.stroke(); c.restore();
    if (o.label) this.textPx(this.w - this.m.r - 4, py - 5, o.label, { align: "right", base: "bottom", color: "ink", halo: true, size: 11.5 }); return this; }
  textPx(px, py, s, o = {}) {
    const c = this.ctx; c.save(); c.font = this.font(o.size || 12, o.weight || 400); c.textAlign = o.align || "left"; c.textBaseline = o.base || "alphabetic";
    if (o.halo) { c.lineWidth = 4; c.lineJoin = "round"; c.strokeStyle = SVL.color("surface"); c.strokeText(s, px, py); }
    c.fillStyle = SVL.color(o.color || "ink2"); c.fillText(s, px, py); c.restore(); return this;
  }
  text(x, y, s, o = {}) { let px = this.X(x) + (o.dx || 0), py = this.Y(y) + (o.dy || 0); const c = this.ctx; c.font = this.font(o.size || 12, o.weight || 400); const tw = c.measureText(s).width, al = o.align || "left";
    const left = al === "left" ? px : al === "center" ? px - tw / 2 : px - tw; if (left < 2) px += 2 - left; if (left + tw > this.w - 2) px -= left + tw - this.w + 2;
    return this.textPx(px, py, s, Object.assign({ halo: true }, o)); }
  legend(items) {
    this.legendEl.replaceChildren(...items.map(it => SVL.el("span", { class: "lg" }, [SVL.el("i", { class: "lg-" + (it.kind || "line"), style: "--c:" + SVL.color(it.color || "blue") }), SVL.el("span", { text: it.label })])));
    return this;
  }
  /* ---- interaction */
  hover(fn) { this._hover = fn; return this; }
  drag(d) { this._drag = d; this.over.style.touchAction = "none"; this.over.style.cursor = d.cursor || "grab"; return this; }
  click(fn) { this._click = fn; this.over.style.cursor = "pointer"; return this; }
  _pos(ev) { const r = this.over.getBoundingClientRect(), px = ev.clientX - r.left, py = ev.clientY - r.top; return { px, py, x: this.invX(px), y: this.invY(py), inside: px >= this.m.l - 4 && px <= this.w - this.m.r + 4 && py >= this.m.t - 4 && py <= this.h - this.m.b + 4 }; }
  _clearOver() { const c = this.octx; c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); c.clearRect(0, 0, this.w, this.h); }
  _showTip(p) {
    this._clearOver(); if (!this._hover) return; const info = p && p.inside ? this._hover(p) : null;
    if (!info) { this.tip.hidden = true; return; }
    const c = this.octx;
    if (info.x != null) { const px = Math.round(this.X(info.x)) + 0.5; c.strokeStyle = SVL.color("axis"); c.lineWidth = 1; c.beginPath(); c.moveTo(px, this.m.t); c.lineTo(px, this.h - this.m.b); c.stroke(); }
    (info.pts || []).forEach(q => { c.beginPath(); c.arc(this.X(q[0]), this.Y(q[1]), 5, 0, 2 * Math.PI); c.fillStyle = SVL.color(q[2] || "blue"); c.fill(); c.lineWidth = 2; c.strokeStyle = SVL.color("surface"); c.stroke(); });
    const kids = []; if (info.title) kids.push(SVL.el("div", { class: "tip-title", text: info.title }));
    (info.rows || []).forEach(rw => kids.push(SVL.el("div", { class: "tip-row" }, [rw[2] ? SVL.el("i", { style: "--c:" + SVL.color(rw[2]) }) : null, SVL.el("b", { text: rw[1] }), SVL.el("span", { text: rw[0] })])));
    this.tip.replaceChildren(...kids); this.tip.hidden = false;
    const tw = this.tip.offsetWidth, th = this.tip.offsetHeight, ax = info.x != null ? this.X(info.x) : p.px; let left = ax + 14; if (left + tw > this.w - 4) left = ax - tw - 14; if (left < 4) left = 4;
    this.tip.style.left = left + "px"; this.tip.style.top = Math.max(4, Math.min(this.h - th - 4, p.py - th / 2)) + "px";
  }
  _bind() {
    const ov = this.over;
    ov.addEventListener("pointermove", ev => { const p = this._pos(ev); if (this._active != null) { ev.preventDefault(); this._drag.move(this._active, p); return; } if (this._drag && this._drag.hit) ov.style.cursor = this._drag.hit(p) ? "grab" : (this._click ? "pointer" : "default"); this._showTip(p); this._kb = null; });
    ov.addEventListener("pointerleave", () => { if (this._active == null) { this.tip.hidden = true; this._clearOver(); } });
    ov.addEventListener("pointerdown", ev => { const p = this._pos(ev); if (this._drag) { const hnd = this._drag.hit(p); if (hnd != null && hnd !== false) { this._active = hnd; ov.setPointerCapture(ev.pointerId); ov.style.cursor = "grabbing"; this.tip.hidden = true; ev.preventDefault(); return; } } if (this._click && p.inside) this._click(p); });
    const up = ev => { if (this._active != null) { const a = this._active; this._active = null; ov.style.cursor = "grab"; try { ov.releasePointerCapture(ev.pointerId); } catch (e) { /* already released */ } if (this._drag.end) this._drag.end(a); } };
    ov.addEventListener("pointerup", up); ov.addEventListener("pointercancel", up);
    this.wrap.addEventListener("keydown", ev => {              // keyboard readout: arrow keys walk the crosshair
      if (!this._hover || (ev.key !== "ArrowLeft" && ev.key !== "ArrowRight")) return; ev.preventDefault();
      const f = this._kb == null ? 0.5 : this._kb, nf = Math.max(0, Math.min(1, f + (ev.key === "ArrowRight" ? 0.02 : -0.02))); this._kb = nf;
      const px = this.m.l + nf * this.pw, py = this.m.t + this.ph / 2; this._showTip({ px, py, x: this.invX(px), y: this.invY(py), inside: true });
    });
    this.wrap.addEventListener("blur", () => { this.tip.hidden = true; this._clearOver(); this._kb = null; });
  }
}
SVL.Plot = Plot;
})(typeof globalThis !== "undefined" ? globalThis : this);
