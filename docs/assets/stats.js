/* Statistics Visual Lab — numerical core.
   Plain JavaScript, no dependencies. Everything hangs off the global `SVLStats`.
   Checked against SciPy / statsmodels by tests/run_tests.mjs (see docs/README.md). */
(function (root) {
"use strict";
const S = {};

/* ------------------------------------------------------------------ helpers */
const sum = a => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; return s; };
const dot = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };
const range = (n, f) => Array.from({ length: n }, (_, i) => (f ? f(i) : i));
const linspace = (a, b, n) => range(n, i => a + (b - a) * i / (n - 1));
S.sum = sum; S.dot = dot; S.range = range; S.linspace = linspace;
S.clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* ------------------------------------------------------------------ special functions */
const LG = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
  -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
function lgamma(x) {
  if (x < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * x))) - lgamma(1 - x);
  x -= 1; let a = LG[0]; const t = x + 7.5;
  for (let i = 1; i < 9; i++) a += LG[i] / (x + i);
  return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
}
S.lgamma = lgamma;
S.lchoose = (n, k) => lgamma(n + 1) - lgamma(k + 1) - lgamma(n - k + 1);
S.choose = (n, k) => Math.round(Math.exp(S.lchoose(n, k)));

function gser(a, x) {
  let s = 1 / a, del = s, ap = a;
  for (let n = 1; n < 5000; n++) { ap += 1; del *= x / ap; s += del; if (Math.abs(del) < Math.abs(s) * 1e-16) break; }
  return s * Math.exp(-x + a * Math.log(x) - lgamma(a));
}
function gcf(a, x) {
  const tiny = 1e-300; let b = x + 1 - a, c = 1 / tiny, d = 1 / b, h = d;
  for (let i = 1; i < 5000; i++) {
    const an = -i * (i - a); b += 2;
    d = an * d + b; if (Math.abs(d) < tiny) d = tiny;
    c = b + an / c; if (Math.abs(c) < tiny) c = tiny;
    d = 1 / d; const del = d * c; h *= del; if (Math.abs(del - 1) < 1e-16) break;
  }
  return Math.exp(-x + a * Math.log(x) - lgamma(a)) * h;
}
/** regularised lower / upper incomplete gamma */
S.gammaP = (a, x) => (x <= 0 ? 0 : x < a + 1 ? gser(a, x) : 1 - gcf(a, x));
S.gammaQ = (a, x) => (x <= 0 ? 1 : x < a + 1 ? 1 - gser(a, x) : gcf(a, x));

function betacf(x, a, b) {
  const tiny = 1e-300, qab = a + b, qap = a + 1, qam = a - 1;
  let c = 1, d = 1 - qab * x / qap; if (Math.abs(d) < tiny) d = tiny; d = 1 / d; let h = d;
  for (let m = 1; m <= 3000; m++) {
    const m2 = 2 * m; let aa = m * (b - m) * x / ((qam + m2) * (a + m2));
    d = 1 + aa * d; if (Math.abs(d) < tiny) d = tiny; c = 1 + aa / c; if (Math.abs(c) < tiny) c = tiny; d = 1 / d; h *= d * c;
    aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
    d = 1 + aa * d; if (Math.abs(d) < tiny) d = tiny; c = 1 + aa / c; if (Math.abs(c) < tiny) c = tiny; d = 1 / d;
    const del = d * c; h *= del; if (Math.abs(del - 1) < 1e-15) break;
  }
  return h;
}
/** regularised incomplete beta I_x(a, b) */
S.betaI = function (x, a, b) {
  if (x <= 0) return 0; if (x >= 1) return 1;
  const bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2) ? bt * betacf(x, a, b) / a : 1 - bt * betacf(1 - x, b, a) / b;
};
S.erfc = z => (z >= 0 ? S.gammaQ(0.5, z * z) : 2 - S.gammaQ(0.5, z * z));
S.erf = z => 1 - S.erfc(z);

/** monotone root finder for quantiles: smallest x in [lo, hi] with f(x) >= p */
function invert(f, p, lo, hi) {
  for (let i = 0; i < 400; i++) {
    const mid = 0.5 * (lo + hi);
    if (f(mid) < p) lo = mid; else hi = mid;
    if (hi - lo <= 4e-16 * Math.max(Math.abs(lo), Math.abs(hi))) break;
  }
  return 0.5 * (lo + hi);
}
function invertPos(f, p) {            // support [0, inf)
  if (p <= 0) return 0; if (p >= 1) return Infinity;
  let hi = 1; while (f(hi) < p && hi < 1e300) hi *= 2;
  return invert(f, p, hi / 2 === 0.5 ? 0 : hi / 2, hi);
}

/* ------------------------------------------------------------------ distributions */
const D = S.d = {};
const SQ2PI = Math.sqrt(2 * Math.PI);
D.norm = {
  pdf: (x, m = 0, s = 1) => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * SQ2PI),
  cdf: (x, m = 0, s = 1) => 0.5 * S.erfc(-(x - m) / (s * Math.SQRT2)),
  sf: (x, m = 0, s = 1) => 0.5 * S.erfc((x - m) / (s * Math.SQRT2)),
  q: function (p, m = 0, s = 1) {
    if (p <= 0) return -Infinity; if (p >= 1) return Infinity;
    const a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02, 1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00],
      b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02, 6.680131188771972e+01, -1.328068155288572e+01],
      c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00, -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00],
      d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00, 3.754408661907416e+00];
    let x, q, r;
    if (p < 0.02425) { q = Math.sqrt(-2 * Math.log(p)); x = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    else if (p <= 1 - 0.02425) { q = p - 0.5; r = q * q; x = (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1); }
    else { q = Math.sqrt(-2 * Math.log(1 - p)); x = -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    for (let i = 0; i < 2; i++) {                      // Halley refinement to full double precision
      const e = (p < 0.5 ? D.norm.cdf(x) - p : -(D.norm.sf(x) - (1 - p)));
      const u = e * SQ2PI * Math.exp(x * x / 2); x = x - u / (1 + x * u / 2);
    }
    return m + s * x;
  }
};
D.t = {
  pdf: (x, df) => Math.exp(lgamma((df + 1) / 2) - lgamma(df / 2) - 0.5 * Math.log(df * Math.PI) - (df + 1) / 2 * Math.log(1 + x * x / df)),
  cdf: (x, df) => { const p = 0.5 * S.betaI(df / (df + x * x), df / 2, 0.5); return x > 0 ? 1 - p : p; },
  sf: (x, df) => D.t.cdf(-x, df),
  q: (p, df) => { if (p === 0.5) return 0; if (p < 0.5) return -D.t.q(1 - p, df); return invertPos(x => D.t.cdf(x, df), p); }
};
D.chi2 = {
  pdf: (x, k) => (x <= 0 ? 0 : Math.exp((k / 2 - 1) * Math.log(x) - x / 2 - (k / 2) * Math.LN2 - lgamma(k / 2))),
  cdf: (x, k) => S.gammaP(k / 2, x / 2),
  sf: (x, k) => S.gammaQ(k / 2, x / 2),
  q: (p, k) => invertPos(x => D.chi2.cdf(x, k), p)
};
D.F = {
  pdf: (x, d1, d2) => (x <= 0 ? 0 : Math.exp(0.5 * (d1 * Math.log(d1 * x) + d2 * Math.log(d2) - (d1 + d2) * Math.log(d1 * x + d2)) - Math.log(x) - (lgamma(d1 / 2) + lgamma(d2 / 2) - lgamma((d1 + d2) / 2)))),
  cdf: (x, d1, d2) => (x <= 0 ? 0 : S.betaI(d1 * x / (d1 * x + d2), d1 / 2, d2 / 2)),
  sf: (x, d1, d2) => (x <= 0 ? 1 : S.betaI(d2 / (d1 * x + d2), d2 / 2, d1 / 2)),
  q: (p, d1, d2) => invertPos(x => D.F.cdf(x, d1, d2), p)
};
D.binom = {
  pmf: (k, n, p) => (k < 0 || k > n || k !== Math.floor(k) ? 0 : p <= 0 ? (k === 0 ? 1 : 0) : p >= 1 ? (k === n ? 1 : 0) : Math.exp(S.lchoose(n, k) + k * Math.log(p) + (n - k) * Math.log(1 - p))),
  cdf: (k, n, p) => { k = Math.floor(k); return k < 0 ? 0 : k >= n ? 1 : S.betaI(1 - p, n - k, k + 1); },
  sf: (k, n, p) => 1 - D.binom.cdf(k, n, p),
  q: (q, n, p) => { let c = 0; for (let k = 0; k <= n; k++) { c += D.binom.pmf(k, n, p); if (c >= q - 1e-12) return k; } return n; }
};
D.pois = {
  pmf: (k, lam) => (k < 0 || k !== Math.floor(k) ? 0 : Math.exp(-lam + k * Math.log(lam) - lgamma(k + 1))),
  cdf: (k, lam) => (k < 0 ? 0 : S.gammaQ(Math.floor(k) + 1, lam)),
  sf: (k, lam) => (k < 0 ? 1 : S.gammaP(Math.floor(k) + 1, lam)),
  q: (q, lam) => { let c = 0; for (let k = 0; k < 1e6; k++) { c += D.pois.pmf(k, lam); if (c >= q - 1e-12) return k; } return Infinity; }
};
D.geom = {                                   // number of tries up to and including the first success (1, 2, ...)
  pmf: (k, p) => (k < 1 || k !== Math.floor(k) ? 0 : p * Math.pow(1 - p, k - 1)),
  cdf: (k, p) => (k < 1 ? 0 : 1 - Math.pow(1 - p, Math.floor(k)))
};
D.expo = {
  pdf: (x, rate = 1) => (x < 0 ? 0 : rate * Math.exp(-rate * x)),
  cdf: (x, rate = 1) => (x < 0 ? 0 : 1 - Math.exp(-rate * x)),
  sf: (x, rate = 1) => (x < 0 ? 1 : Math.exp(-rate * x)),
  q: (p, rate = 1) => -Math.log(1 - p) / rate
};
D.gamma = {                                  // shape k, scale theta
  pdf: (x, k, th = 1) => (x <= 0 ? 0 : Math.exp((k - 1) * Math.log(x) - x / th - k * Math.log(th) - lgamma(k))),
  cdf: (x, k, th = 1) => S.gammaP(k, x / th),
  sf: (x, k, th = 1) => S.gammaQ(k, x / th),
  q: (p, k, th = 1) => th * invertPos(x => S.gammaP(k, x), p)
};
D.beta = {
  pdf: (x, a, b) => (x < 0 || x > 1 ? 0 : (x === 0 || x === 1) ? (x === 0 ? (a < 1 ? Infinity : a === 1 ? b : 0) : (b < 1 ? Infinity : b === 1 ? a : 0)) : Math.exp((a - 1) * Math.log(x) + (b - 1) * Math.log(1 - x) + lgamma(a + b) - lgamma(a) - lgamma(b))),
  cdf: (x, a, b) => S.betaI(x, a, b),
  sf: (x, a, b) => S.betaI(1 - x, b, a),
  q: (p, a, b) => (p <= 0 ? 0 : p >= 1 ? 1 : invert(x => S.betaI(x, a, b), p, 0, 1))
};
D.lnorm = {
  pdf: (x, mu = 0, s = 1) => (x <= 0 ? 0 : Math.exp(-0.5 * ((Math.log(x) - mu) / s) ** 2) / (x * s * SQ2PI)),
  cdf: (x, mu = 0, s = 1) => (x <= 0 ? 0 : D.norm.cdf(Math.log(x), mu, s)),
  sf: (x, mu = 0, s = 1) => (x <= 0 ? 1 : D.norm.sf(Math.log(x), mu, s)),
  q: (p, mu = 0, s = 1) => Math.exp(D.norm.q(p, mu, s))
};
D.unif = {
  pdf: (x, a = 0, b = 1) => (x < a || x > b ? 0 : 1 / (b - a)),
  cdf: (x, a = 0, b = 1) => (x <= a ? 0 : x >= b ? 1 : (x - a) / (b - a)),
  q: (p, a = 0, b = 1) => a + p * (b - a)
};
D.weibull = {                                // shape k, scale lam
  pdf: (x, k, lam = 1) => (x < 0 ? 0 : x === 0 ? (k < 1 ? Infinity : k === 1 ? 1 / lam : 0) : (k / lam) * Math.pow(x / lam, k - 1) * Math.exp(-Math.pow(x / lam, k))),
  cdf: (x, k, lam = 1) => (x <= 0 ? 0 : 1 - Math.exp(-Math.pow(x / lam, k))),
  sf: (x, k, lam = 1) => (x <= 0 ? 1 : Math.exp(-Math.pow(x / lam, k))),
  q: (p, k, lam = 1) => lam * Math.pow(-Math.log(1 - p), 1 / k),
  hazard: (x, k, lam = 1) => (k / lam) * Math.pow(x / lam, k - 1)
};

/* ------------------------------------------------------------------ random numbers (seeded) */
S.rng = function (seed) {
  let a = (seed >>> 0) || 1;
  const u = function () {                    // mulberry32
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  let spare = null;
  const r = { u };
  r.unif = (lo = 0, hi = 1) => lo + (hi - lo) * u();
  r.int = n => Math.floor(u() * n);
  r.bern = p => (u() < p ? 1 : 0);
  r.norm = function (m = 0, s = 1) {
    if (spare !== null) { const z = spare; spare = null; return m + s * z; }
    let x, y, w;
    do { x = 2 * u() - 1; y = 2 * u() - 1; w = x * x + y * y; } while (w >= 1 || w === 0);
    const f = Math.sqrt(-2 * Math.log(w) / w); spare = y * f; return m + s * x * f;
  };
  r.exp = (rate = 1) => -Math.log(1 - u()) / rate;
  r.gamma = function (k, scale = 1) {         // Marsaglia–Tsang
    if (k < 1) return r.gamma(k + 1, scale) * Math.pow(u(), 1 / k);
    const d = k - 1 / 3, c = 1 / Math.sqrt(9 * d);
    for (;;) {
      let x, v; do { x = r.norm(); v = 1 + c * x; } while (v <= 0);
      v = v * v * v; const w = u();
      if (w < 1 - 0.0331 * x * x * x * x || Math.log(w) < 0.5 * x * x + d * (1 - v + Math.log(v))) return d * v * scale;
    }
  };
  r.beta = (a2, b2) => { const x = r.gamma(a2), y = r.gamma(b2); return x / (x + y); };
  r.chisq = df => r.gamma(df / 2, 2);
  r.t = df => r.norm() / Math.sqrt(r.chisq(df) / df);
  r.lnorm = (mu = 0, s = 1) => Math.exp(r.norm(mu, s));
  r.cauchy = (loc = 0, sc = 1) => loc + sc * Math.tan(Math.PI * (u() - 0.5));
  r.pareto = (alpha, xm = 1) => xm / Math.pow(1 - u(), 1 / alpha);
  r.weibull = (k, lam = 1) => lam * Math.pow(-Math.log(1 - u()), 1 / k);
  r.tri = function (lo, mode, hi) { const w = u(), fc = (mode - lo) / (hi - lo); return w < fc ? lo + Math.sqrt(w * (hi - lo) * (mode - lo)) : hi - Math.sqrt((1 - w) * (hi - lo) * (hi - mode)); };
  r.binom = function (n, p) {                // exact: inversion, searching outward from the mode
    if (p <= 0 || n <= 0) return 0; if (p >= 1) return n;
    if (n < 40) { let k = 0; for (let i = 0; i < n; i++) if (u() < p) k++; return k; }
    const q = 1 - p, m = Math.min(n, Math.floor((n + 1) * p));
    const pm = Math.exp(S.lchoose(n, m) + m * Math.log(p) + (n - m) * Math.log(q));
    let U = u() - pm; if (U <= 0) return m;
    let up = m, dn = m, pu = pm, pd = pm;
    for (;;) {
      let moved = false;
      if (up < n) { pu *= (n - up) / (up + 1) * p / q; up++; U -= pu; if (U <= 0) return up; moved = true; }
      if (dn > 0) { pd *= dn / (n - dn + 1) * q / p; dn--; U -= pd; if (U <= 0) return dn; moved = true; }
      if (!moved || (pu < 1e-300 && pd < 1e-300)) return m;
    }
  };
  r.pois = function (lam) {
    if (lam <= 0) return 0;
    if (lam < 30) { const L = Math.exp(-lam); let k = 0, p = 1; do { k++; p *= u(); } while (p > L); return k - 1; }
    const m = Math.floor(lam), pm = Math.exp(-lam + m * Math.log(lam) - lgamma(m + 1));
    let U = u() - pm; if (U <= 0) return m;
    let up = m, dn = m, pu = pm, pd = pm;
    for (;;) {
      pu *= lam / (up + 1); up++; U -= pu; if (U <= 0) return up;
      if (dn > 0) { pd *= dn / lam; dn--; U -= pd; if (U <= 0) return dn; }
      if (pu < 1e-300 && (dn === 0 || pd < 1e-300)) return m;
    }
  };
  r.geom = p => Math.max(1, Math.ceil(Math.log(1 - u()) / Math.log(1 - p)));
  r.choice = arr => arr[r.int(arr.length)];
  r.shuffle = function (arr) { for (let i = arr.length - 1; i > 0; i--) { const j = r.int(i + 1); const t = arr[i]; arr[i] = arr[j]; arr[j] = t; } return arr; };
  r.sample = (arr, k) => r.shuffle(arr.slice()).slice(0, k);
  r.resample = arr => range(arr.length, () => arr[r.int(arr.length)]);
  r.normArr = (n, m = 0, s = 1) => range(n, () => r.norm(m, s));
  r.categorical = function (probs) { let w = u(), c = 0; for (let i = 0; i < probs.length; i++) { c += probs[i]; if (w < c) return i; } return probs.length - 1; };
  return r;
};

/* ------------------------------------------------------------------ descriptive statistics */
S.mean = a => sum(a) / a.length;
S.variance = function (a, ddof = 1) { const m = S.mean(a); let s = 0; for (let i = 0; i < a.length; i++) s += (a[i] - m) ** 2; return s / (a.length - ddof); };
S.sd = (a, ddof = 1) => Math.sqrt(S.variance(a, ddof));
S.sorted = a => Array.from(a).sort((x, y) => x - y);
S.quantileSorted = function (s, p) {           // linear interpolation (NumPy default, "type 7")
  if (!s.length) return NaN; const h = (s.length - 1) * p, lo = Math.floor(h), hi = Math.ceil(h);
  return s[lo] + (s[hi] - s[lo]) * (h - lo);
};
S.quantile = (a, p) => S.quantileSorted(S.sorted(a), p);
S.median = a => S.quantile(a, 0.5);
S.iqr = a => { const s = S.sorted(a); return S.quantileSorted(s, 0.75) - S.quantileSorted(s, 0.25); };
S.mad = function (a, scale = 1.482602218505602) { const m = S.median(a); return scale * S.median(a.map(v => Math.abs(v - m))); };
S.min = a => { let m = Infinity; for (const v of a) if (v < m) m = v; return m; };
S.max = a => { let m = -Infinity; for (const v of a) if (v > m) m = v; return m; };
S.skew = function (a) { const m = S.mean(a), n = a.length; let m2 = 0, m3 = 0; for (const v of a) { m2 += (v - m) ** 2; m3 += (v - m) ** 3; } m2 /= n; m3 /= n; return m3 / Math.pow(m2, 1.5); };
S.kurt = function (a) { const m = S.mean(a), n = a.length; let m2 = 0, m4 = 0; for (const v of a) { m2 += (v - m) ** 2; m4 += (v - m) ** 4; } m2 /= n; m4 /= n; return m4 / (m2 * m2) - 3; };
S.trimmedMean = function (a, prop) { const s = S.sorted(a), k = Math.floor(prop * s.length); return S.mean(s.slice(k, s.length - k)); };
S.ranks = function (a) {                        // average ranks for ties, 1-based
  const idx = range(a.length).sort((i, j) => a[i] - a[j]), r = new Array(a.length);
  for (let i = 0; i < idx.length;) { let j = i; while (j + 1 < idx.length && a[idx[j + 1]] === a[idx[i]]) j++; const rk = (i + j) / 2 + 1; for (let k = i; k <= j; k++) r[idx[k]] = rk; i = j + 1; }
  return r;
};
S.cov = function (x, y, ddof = 1) { const mx = S.mean(x), my = S.mean(y); let s = 0; for (let i = 0; i < x.length; i++) s += (x[i] - mx) * (y[i] - my); return s / (x.length - ddof); };
S.cor = (x, y) => S.cov(x, y) / (S.sd(x) * S.sd(y));
S.spearman = (x, y) => S.cor(S.ranks(x), S.ranks(y));
S.hist = function (a, lo, hi, nbins) {
  const counts = new Array(nbins).fill(0), w = (hi - lo) / nbins;
  for (const v of a) { if (v < lo || v > hi) continue; let b = Math.floor((v - lo) / w); if (b >= nbins) b = nbins - 1; counts[b]++; }
  return { counts, edges: range(nbins + 1, i => lo + i * w), width: w };
};
S.silverman = function (a) { const s = S.sd(a), q = S.iqr(a) / 1.34; return 0.9 * Math.min(s, q > 0 ? q : s) * Math.pow(a.length, -0.2); };
S.kde = function (a, grid, bw) { const h = bw || S.silverman(a), n = a.length; return grid.map(g => { let s = 0; for (let i = 0; i < n; i++) { const z = (g - a[i]) / h; s += Math.exp(-0.5 * z * z); } return s / (n * h * SQ2PI); }); };
S.cumsum = a => { let s = 0; return a.map(v => (s += v)); };

/* ------------------------------------------------------------------ linear algebra */
S.solve = function (A, b) {                     // Gaussian elimination with partial pivoting; b may be a vector or matrix (array of rows)
  const n = A.length, M = A.map((r, i) => r.concat(Array.isArray(b[0]) ? b[i] : [b[i]])), m = M[0].length;
  for (let c = 0; c < n; c++) {
    let piv = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[piv][c])) piv = r;
    if (Math.abs(M[piv][c]) < 1e-300) throw new Error("singular matrix");
    if (piv !== c) { const t = M[c]; M[c] = M[piv]; M[piv] = t; }
    for (let r = c + 1; r < n; r++) { const f = M[r][c] / M[c][c]; if (f !== 0) for (let k = c; k < m; k++) M[r][k] -= f * M[c][k]; }
  }
  const X = range(n, () => new Array(m - n).fill(0));
  for (let k = 0; k < m - n; k++) for (let r = n - 1; r >= 0; r--) { let s = M[r][n + k]; for (let c = r + 1; c < n; c++) s -= M[r][c] * X[c][k]; X[r][k] = s / M[r][r]; }
  return Array.isArray(b[0]) ? X : X.map(r => r[0]);
};
S.inv = A => S.solve(A, range(A.length, i => range(A.length, j => (i === j ? 1 : 0))));
S.matmul = (A, B) => A.map(r => range(B[0].length, j => { let s = 0; for (let k = 0; k < B.length; k++) s += r[k] * B[k][j]; return s; }));
S.transpose = A => range(A[0].length, j => A.map(r => r[j]));
S.eigSym = function (A0) {                      // cyclic Jacobi; returns eigenvalues (descending) and eigenvectors as columns
  const n = A0.length, A = A0.map(r => r.slice()), V = range(n, i => range(n, j => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 100; sweep++) {
    let off = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] * A[i][j];
    if (off < 1e-22) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(A[p][q]) < 1e-300) continue;
      const th = (A[q][q] - A[p][p]) / (2 * A[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) { const akp = A[k][p], akq = A[k][q]; A[k][p] = c * akp - s * akq; A[k][q] = s * akp + c * akq; }
      for (let k = 0; k < n; k++) { const apk = A[p][k], aqk = A[q][k]; A[p][k] = c * apk - s * aqk; A[q][k] = s * apk + c * aqk; }
      for (let k = 0; k < n; k++) { const vkp = V[k][p], vkq = V[k][q]; V[k][p] = c * vkp - s * vkq; V[k][q] = s * vkp + c * vkq; }
    }
  }
  const order = range(n).sort((i, j) => A[j][j] - A[i][i]);
  return { values: order.map(i => A[i][i]), vectors: V.map(r => order.map(i => r[i])) };
};
function qrSolve(X, y) {                        // Householder least squares; returns beta and (X'X)^-1
  const n = X.length, p = X[0].length, A = X.map(r => Float64Array.from(r)), b = Float64Array.from(y);
  for (let k = 0; k < p; k++) {
    let nrm = 0; for (let i = k; i < n; i++) nrm += A[i][k] * A[i][k]; nrm = Math.sqrt(nrm);
    if (nrm === 0) continue;
    const alpha = A[k][k] > 0 ? -nrm : nrm, v = new Float64Array(n);
    v[k] = A[k][k] - alpha; for (let i = k + 1; i < n; i++) v[i] = A[i][k];
    let vn = 0; for (let i = k; i < n; i++) vn += v[i] * v[i]; if (vn === 0) continue;
    for (let j = k; j < p; j++) { let d = 0; for (let i = k; i < n; i++) d += v[i] * A[i][j]; const f = 2 * d / vn; for (let i = k; i < n; i++) A[i][j] -= f * v[i]; }
    let d = 0; for (let i = k; i < n; i++) d += v[i] * b[i]; const f = 2 * d / vn; for (let i = k; i < n; i++) b[i] -= f * v[i];
  }
  const beta = new Array(p).fill(0);
  for (let k = p - 1; k >= 0; k--) { let s = b[k]; for (let j = k + 1; j < p; j++) s -= A[k][j] * beta[j]; beta[k] = Math.abs(A[k][k]) > 1e-12 ? s / A[k][k] : 0; }
  const Ri = range(p, () => new Array(p).fill(0));
  for (let j = 0; j < p; j++) { Ri[j][j] = Math.abs(A[j][j]) > 1e-12 ? 1 / A[j][j] : 0; for (let i = j - 1; i >= 0; i--) { let s = 0; for (let k = i + 1; k <= j; k++) s += A[i][k] * Ri[k][j]; Ri[i][j] = Math.abs(A[i][i]) > 1e-12 ? -s / A[i][i] : 0; } }
  const XtXi = range(p, i => range(p, j => { let s = 0; for (let k = Math.max(i, j); k < p; k++) s += Ri[i][k] * Ri[j][k]; return s; }));
  return { beta, XtXi };
}
S.qrSolve = qrSolve;

/* ------------------------------------------------------------------ regression models */
/** ordinary least squares. X: array of rows; include a column of 1s for the intercept. */
S.ols = function (X, y, w) {
  const n = X.length, p = X[0].length;
  const fit = w ? qrSolve(X.map((r, i) => r.map(v => v * Math.sqrt(w[i]))), y.map((v, i) => v * Math.sqrt(w[i]))) : qrSolve(X, y);
  const b = fit.beta, fitted = X.map(r => dot(r, b)), resid = y.map((v, i) => v - fitted[i]);
  const rss = sum(resid.map((e, i) => (w ? w[i] : 1) * e * e)), df = n - p, s2 = rss / df;
  const ybar = w ? sum(y.map((v, i) => v * w[i])) / sum(w) : S.mean(y), tss = sum(y.map((v, i) => (w ? w[i] : 1) * (v - ybar) ** 2));
  const se = b.map((_, j) => Math.sqrt(s2 * fit.XtXi[j][j])), t = b.map((v, j) => v / se[j]);
  const hat = X.map((r, i) => { let h = 0; for (let j = 0; j < p; j++) for (let k = 0; k < p; k++) h += r[j] * fit.XtXi[j][k] * r[k]; return h * (w ? w[i] : 1); });
  return { b, se, t, p: t.map(v => 2 * D.t.sf(Math.abs(v), df)), fitted, resid, rss, tss, df, n, sigma: Math.sqrt(s2), s2,
    r2: 1 - rss / tss, adjR2: 1 - (rss / df) / (tss / (n - 1)), XtXi: fit.XtXi, hat };
};
/** simple linear regression y = b0 + b1 x with everything needed for confidence and prediction bands */
S.linreg = function (x, y) {
  const n = x.length, xbar = S.mean(x), ybar = S.mean(y);
  let sxx = 0, sxy = 0, syy = 0; for (let i = 0; i < n; i++) { sxx += (x[i] - xbar) ** 2; sxy += (x[i] - xbar) * (y[i] - ybar); syy += (y[i] - ybar) ** 2; }
  const b1 = sxy / sxx, b0 = ybar - b1 * xbar, resid = y.map((v, i) => v - b0 - b1 * x[i]), rss = sum(resid.map(e => e * e));
  const s = Math.sqrt(rss / (n - 2)), se1 = s / Math.sqrt(sxx), se0 = s * Math.sqrt(1 / n + xbar * xbar / sxx), r = sxy / Math.sqrt(sxx * syy);
  const tcrit = c => D.t.q(1 - (1 - c) / 2, n - 2);
  return { n, b0, b1, se0, se1, s, r, r2: r * r, sxx, sxy, syy, xbar, ybar, resid, rss, t1: b1 / se1, p1: 2 * D.t.sf(Math.abs(b1 / se1), n - 2),
    predict: x0 => b0 + b1 * x0,
    seMean: x0 => s * Math.sqrt(1 / n + (x0 - xbar) ** 2 / sxx),
    sePred: x0 => s * Math.sqrt(1 + 1 / n + (x0 - xbar) ** 2 / sxx),
    tcrit };
};
S.polyX = (x, deg) => x.map(v => range(deg + 1, k => Math.pow(v, k)));
/** ridge regression on standardised predictors (intercept not penalised). Returns coefficients on the standardised scale. */
S.ridge = function (Z, yc, lambda) {
  const p = Z[0].length, A = range(p, i => range(p, j => { let s = 0; for (let k = 0; k < Z.length; k++) s += Z[k][i] * Z[k][j]; return s + (i === j ? lambda : 0); }));
  const rhs = range(p, i => { let s = 0; for (let k = 0; k < Z.length; k++) s += Z[k][i] * yc[k]; return s; });
  return S.solve(A, rhs);
};
/** lasso by coordinate descent: minimises (1/2n)||y - Zb||^2 + lambda*||b||_1 (same objective as scikit-learn) */
S.lasso = function (Z, yc, lambda, start) {
  const n = Z.length, p = Z[0].length, b = start ? start.slice() : new Array(p).fill(0), r = yc.map((v, i) => v - dot(Z[i], b));
  const zz = range(p, j => { let s = 0; for (let i = 0; i < n; i++) s += Z[i][j] * Z[i][j]; return s / n; });
  for (let it = 0; it < 2000; it++) {
    let maxch = 0;
    for (let j = 0; j < p; j++) {
      let rho = 0; for (let i = 0; i < n; i++) rho += Z[i][j] * (r[i] + Z[i][j] * b[j]); rho /= n;
      const nb = Math.sign(rho) * Math.max(Math.abs(rho) - lambda, 0) / zz[j], dlt = nb - b[j];
      if (dlt !== 0) { for (let i = 0; i < n; i++) r[i] -= Z[i][j] * dlt; b[j] = nb; maxch = Math.max(maxch, Math.abs(dlt)); }
    }
    if (maxch < 1e-9) break;
  }
  return b;
};
S.standardize = function (X) {                  // columns to mean 0, sd 1 (ddof = 1)
  const p = X[0].length, m = range(p, j => S.mean(X.map(r => r[j]))), s = range(p, j => S.sd(X.map(r => r[j])));
  return { Z: X.map(r => r.map((v, j) => (v - m[j]) / (s[j] || 1))), mean: m, sd: s };
};
const logistic = e => 1 / (1 + Math.exp(-e));
S.expit = logistic; S.logit = p => Math.log(p / (1 - p));
/** generalised linear model by iteratively reweighted least squares. family: "binomial" (logit) or "poisson" (log). */
S.glm = function (X, y, family, offset) {
  const n = X.length, p = X[0].length, off = offset || new Array(n).fill(0); let b = new Array(p).fill(0);
  if (family === "poisson") b[0] = Math.log(Math.max(sum(y) / sum(off.map(o => Math.exp(o))), 1e-8));
  const loglik = bb => { let l = 0; for (let i = 0; i < n; i++) { const eta = dot(X[i], bb) + off[i]; l += family === "binomial" ? y[i] * eta - Math.log(1 + Math.exp(eta)) : y[i] * eta - Math.exp(eta) - lgamma(y[i] + 1); } return l; };
  let cov = null, ll = loglik(b), iter = 0, converged = false;
  for (; iter < 60; iter++) {
    const eta = X.map((r, i) => S.clamp(dot(r, b) + off[i], -30, 30)), mu = eta.map(e => (family === "binomial" ? logistic(e) : Math.exp(e)));
    const w = mu.map(m => Math.max(family === "binomial" ? m * (1 - m) : m, 1e-10)), z = eta.map((e, i) => e - off[i] + (y[i] - mu[i]) / w[i]);
    const fit = qrSolve(X.map((r, i) => r.map(v => v * Math.sqrt(w[i]))), z.map((v, i) => v * Math.sqrt(w[i])));
    let nb = fit.beta, nll = loglik(nb), half = 0;
    while (nll < ll - 1e-9 && half < 20) { nb = nb.map((v, j) => 0.5 * (v + b[j])); nll = loglik(nb); half++; }
    const ch = Math.max(...nb.map((v, j) => Math.abs(v - b[j]))); b = nb; ll = nll; cov = fit.XtXi;
    if (ch < 1e-9) { converged = true; iter++; break; }
  }
  { const eta = X.map((r, i) => S.clamp(dot(r, b) + off[i], -30, 30)), mu = eta.map(e => (family === "binomial" ? logistic(e) : Math.exp(e))), w = mu.map(m => Math.max(family === "binomial" ? m * (1 - m) : m, 1e-10));
    cov = qrSolve(X.map((r, i) => r.map(v => v * Math.sqrt(w[i]))), new Array(n).fill(0)).XtXi; }
  const se = b.map((_, j) => Math.sqrt(cov[j][j]));
  return { b, se, z: b.map((v, j) => v / se[j]), p: b.map((v, j) => 2 * D.norm.sf(Math.abs(v / se[j]))), ll, cov, iter, converged,
    predict: (row, o = 0) => { const e = dot(row, b) + o; return family === "binomial" ? logistic(e) : Math.exp(e); } };
};

/* ------------------------------------------------------------------ classical tests */
S.tTest1 = function (x, mu0 = 0) { const n = x.length, m = S.mean(x), s = S.sd(x), se = s / Math.sqrt(n), t = (m - mu0) / se, df = n - 1; return { n, mean: m, sd: s, se, t, df, p: 2 * D.t.sf(Math.abs(t), df), ci: c => { const q = D.t.q(1 - (1 - c) / 2, df); return [m - q * se, m + q * se]; } }; };
S.welch = function (a, b) {
  const na = a.length, nb = b.length, ma = S.mean(a), mb = S.mean(b), va = S.variance(a), vb = S.variance(b), se = Math.sqrt(va / na + vb / nb), t = (ma - mb) / se;
  const df = (va / na + vb / nb) ** 2 / ((va / na) ** 2 / (na - 1) + (vb / nb) ** 2 / (nb - 1)), sp = Math.sqrt(((na - 1) * va + (nb - 1) * vb) / (na + nb - 2));
  return { diff: ma - mb, se, t, df, p: 2 * D.t.sf(Math.abs(t), df), d: (ma - mb) / sp, ci: c => { const q = D.t.q(1 - (1 - c) / 2, df); return [ma - mb - q * se, ma - mb + q * se]; } };
};
S.studentT = function (a, b) { const na = a.length, nb = b.length, sp2 = ((na - 1) * S.variance(a) + (nb - 1) * S.variance(b)) / (na + nb - 2), se = Math.sqrt(sp2 * (1 / na + 1 / nb)), t = (S.mean(a) - S.mean(b)) / se, df = na + nb - 2; return { t, df, se, p: 2 * D.t.sf(Math.abs(t), df) }; };
S.propZ = function (k1, n1, k2, n2) { const p1 = k1 / n1, p2 = k2 / n2, pp = (k1 + k2) / (n1 + n2), se0 = Math.sqrt(pp * (1 - pp) * (1 / n1 + 1 / n2)), z = (p1 - p2) / se0, se = Math.sqrt(p1 * (1 - p1) / n1 + p2 * (1 - p2) / n2); return { p1, p2, diff: p1 - p2, z, p: 2 * D.norm.sf(Math.abs(z)), se, ci: c => { const q = D.norm.q(1 - (1 - c) / 2); return [p1 - p2 - q * se, p1 - p2 + q * se]; } }; };
S.wilson = function (k, n, conf = 0.95) { const z = D.norm.q(1 - (1 - conf) / 2), ph = k / n, den = 1 + z * z / n, c = (ph + z * z / (2 * n)) / den, h = z * Math.sqrt(ph * (1 - ph) / n + z * z / (4 * n * n)) / den; return [c - h, c + h]; };
S.wald = function (k, n, conf = 0.95) { const z = D.norm.q(1 - (1 - conf) / 2), ph = k / n, h = z * Math.sqrt(ph * (1 - ph) / n); return [ph - h, ph + h]; };
S.chi2Table = function (T) {
  const R = T.length, C = T[0].length, rs = T.map(r => sum(r)), cs = range(C, j => sum(T.map(r => r[j]))), N = sum(rs);
  const E = T.map((_, i) => range(C, j => rs[i] * cs[j] / N)); let chi2 = 0;
  const resid = T.map((r, i) => r.map((o, j) => { chi2 += (o - E[i][j]) ** 2 / E[i][j]; return (o - E[i][j]) / Math.sqrt(E[i][j] * (1 - rs[i] / N) * (1 - cs[j] / N)); }));
  const df = (R - 1) * (C - 1);
  return { chi2, df, p: D.chi2.sf(chi2, df), expected: E, resid, N, cramersV: Math.sqrt(chi2 / (N * Math.min(R - 1, C - 1))) };
};
S.anova1 = function (groups) {
  const k = groups.length, all = [].concat(...groups), N = all.length, gm = S.mean(all); let ssb = 0, ssw = 0;
  groups.forEach(g => { const m = S.mean(g); ssb += g.length * (m - gm) ** 2; g.forEach(v => { ssw += (v - m) ** 2; }); });
  const dfb = k - 1, dfw = N - k, F = (ssb / dfb) / (ssw / dfw);
  return { ssb, ssw, sst: ssb + ssw, dfb, dfw, msb: ssb / dfb, msw: ssw / dfw, F, p: D.F.sf(F, dfb, dfw), eta2: ssb / (ssb + ssw) };
};
S.mannWhitney = function (a, b) {                // normal approximation with tie and continuity correction
  const n1 = a.length, n2 = b.length, r = S.ranks(a.concat(b)), R1 = sum(r.slice(0, n1)), U1 = R1 - n1 * (n1 + 1) / 2, N = n1 + n2;
  const cnt = {}; r.forEach(v => { cnt[v] = (cnt[v] || 0) + 1; }); let tie = 0; Object.values(cnt).forEach(t => { tie += t * t * t - t; });
  const sdU = Math.sqrt(n1 * n2 / 12 * (N + 1 - tie / (N * (N - 1)))), mu = n1 * n2 / 2, z = (Math.abs(U1 - mu) - 0.5) / sdU;
  return { U: U1, z: Math.sign(U1 - mu) * z, p: Math.min(1, 2 * D.norm.sf(z)), auc: U1 / (n1 * n2) };
};
S.fisher = function (a, b, c, d) {              // two-sided Fisher exact test for the table [[a, b], [c, d]]
  const r1 = a + b, r2 = c + d, c1 = a + c, N = r1 + r2, lp = k => S.lchoose(r1, k) + S.lchoose(r2, c1 - k) - S.lchoose(N, c1);
  const p0 = Math.exp(lp(a)); let p = 0; for (let k = Math.max(0, c1 - r2); k <= Math.min(r1, c1); k++) { const pk = Math.exp(lp(k)); if (pk <= p0 * (1 + 1e-7)) p += pk; }
  return { p: Math.min(1, p), or: (a * d) / (b * c) };
};
/** power of a two-sided two-sample z test for standardised effect d with n per group */
S.powerTwoSample = function (d, n, alpha = 0.05) { const z = D.norm.q(1 - alpha / 2), ncp = Math.abs(d) * Math.sqrt(n / 2); return D.norm.sf(z - ncp) + D.norm.cdf(-z - ncp); };
S.nTwoSample = function (d, power = 0.8, alpha = 0.05) { return 2 * ((D.norm.q(1 - alpha / 2) + D.norm.q(power)) / d) ** 2; };
S.nTwoProportions = function (p1, p2, power = 0.8, alpha = 0.05) { const za = D.norm.q(1 - alpha / 2), zb = D.norm.q(power), pb = (p1 + p2) / 2; return ((za * Math.sqrt(2 * pb * (1 - pb)) + zb * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2))) / (p1 - p2)) ** 2; };

/* ------------------------------------------------------------------ survival analysis */
/** Kaplan–Meier estimate. times: follow-up times, events: 1 = event observed, 0 = censored. */
S.km = function (times, events) {
  const idx = range(times.length).sort((i, j) => times[i] - times[j]); let atRisk = times.length, s = 1, gw = 0;
  const steps = [], cens = [];
  for (let i = 0; i < idx.length;) {
    const t = times[idx[i]]; let d = 0, c = 0, j = i;
    while (j < idx.length && times[idx[j]] === t) { if (events[idx[j]]) d++; else c++; j++; }
    if (d > 0) { s *= 1 - d / atRisk; gw += atRisk > d ? d / (atRisk * (atRisk - d)) : 0; steps.push({ t, n: atRisk, d, s, se: s * Math.sqrt(gw) }); }
    if (c > 0) cens.push({ t, s, c });
    atRisk -= d + c; i = j;
  }
  const at = t => { let v = 1; for (const st of steps) { if (st.t <= t) v = st.s; else break; } return v; };
  const med = steps.find(st => st.s <= 0.5);
  const nAt = t => times.filter(v => v >= t).length;
  return { steps, cens, at, median: med ? med.t : NaN, nAt, n: times.length, events: sum(events) };
};
/** log-rank test for two groups */
S.logrank = function (t1, e1, t2, e2) {
  const ts = Array.from(new Set(t1.filter((_, i) => e1[i]).concat(t2.filter((_, i) => e2[i])))).sort((a, b) => a - b);
  let O1 = 0, E1 = 0, V = 0;
  for (const t of ts) {
    const n1 = t1.filter(v => v >= t).length, n2 = t2.filter(v => v >= t).length, d1 = t1.filter((v, i) => v === t && e1[i]).length, d2 = t2.filter((v, i) => v === t && e2[i]).length, n = n1 + n2, d = d1 + d2;
    O1 += d1; E1 += d * n1 / n; if (n > 1) V += d * (n1 / n) * (1 - n1 / n) * (n - d) / (n - 1);
  }
  const chi2 = (O1 - E1) ** 2 / V, O2 = sum(e2), E2 = sum(e1) + sum(e2) - E1;
  return { chi2, p: D.chi2.sf(chi2, 1), O1, E1, O2, E2, V };
};
/** Cox proportional-hazards model (Breslow ties), Newton–Raphson. X: array of covariate rows. */
S.coxph = function (times, events, X) {
  const n = times.length, p = X[0].length, ord = range(n).sort((i, j) => times[j] - times[i]);
  const evalAt = function (b) {
    let ll = 0; const g = new Array(p).fill(0), H = range(p, () => new Array(p).fill(0));
    let S0 = 0; const S1 = new Array(p).fill(0), S2 = range(p, () => new Array(p).fill(0));
    for (let i = 0; i < n;) {
      const t = times[ord[i]]; let j = i;
      while (j < n && times[ord[j]] === t) { const k = ord[j], w = Math.exp(dot(X[k], b)); S0 += w; for (let a = 0; a < p; a++) { S1[a] += w * X[k][a]; for (let c = 0; c < p; c++) S2[a][c] += w * X[k][a] * X[k][c]; } j++; }
      for (let m = i; m < j; m++) { const k = ord[m]; if (!events[k]) continue; ll += dot(X[k], b) - Math.log(S0); for (let a = 0; a < p; a++) { g[a] += X[k][a] - S1[a] / S0; for (let c = 0; c < p; c++) H[a][c] += S2[a][c] / S0 - (S1[a] / S0) * (S1[c] / S0); } }
      i = j;
    }
    return { ll, g, H };
  };
  let b = new Array(p).fill(0), cur = evalAt(b);
  for (let it = 0; it < 50; it++) {
    const step = S.solve(cur.H, cur.g); let nb = b.map((v, j) => v + step[j]), nxt = evalAt(nb), half = 0;
    while (nxt.ll < cur.ll - 1e-10 && half < 25) { nb = nb.map((v, j) => 0.5 * (v + b[j])); nxt = evalAt(nb); half++; }
    const ch = Math.max(...nb.map((v, j) => Math.abs(v - b[j]))); b = nb; cur = nxt; if (ch < 1e-10) break;
  }
  const cov = S.inv(cur.H), se = b.map((_, j) => Math.sqrt(cov[j][j]));
  return { b, se, hr: b.map(Math.exp), ll: cur.ll, ll0: evalAt(new Array(p).fill(0)).ll, z: b.map((v, j) => v / se[j]), p: b.map((v, j) => 2 * D.norm.sf(Math.abs(v / se[j]))) };
};

/* ------------------------------------------------------------------ linear mixed model (maximum likelihood by EM) */
/** y = X beta + Z b_g + e, b_g ~ N(0, Dm), e ~ N(0, sigma2). X, Z: arrays of rows; g: group index 0..m-1 per row. */
S.lmm = function (y, X, Z, g, opts) {
  const o = Object.assign({ maxIter: 2000, tol: 1e-9 }, opts), N = y.length, p = X[0].length, q = Z[0].length, m = Math.max(...g) + 1;
  const rows = range(m, () => []); g.forEach((gi, i) => rows[gi].push(i));
  let beta = qrSolve(X, y).beta, sigma2 = S.variance(y.map((v, i) => v - dot(X[i], beta))) / 2, Dm = range(q, i => range(q, j => (i === j ? sigma2 : 0))), b = range(m, () => new Array(q).fill(0));
  const ZtZ = rows.map(rs => range(q, a => range(q, c => { let s = 0; for (const i of rs) s += Z[i][a] * Z[i][c]; return s; })));
  let iter = 0;
  for (; iter < o.maxIter; iter++) {
    let Di; try { Di = S.inv(Dm); } catch (e) { Di = S.inv(Dm.map((r, i) => r.map((v, j) => v + (i === j ? 1e-10 : 0)))); }
    const sumBB = range(q, () => new Array(q).fill(0)); let sse = 0;
    for (let k = 0; k < m; k++) {
      const W = S.inv(range(q, a => range(q, c => ZtZ[k][a][c] / sigma2 + Di[a][c])));
      const zr = new Array(q).fill(0); for (const i of rows[k]) { const r = y[i] - dot(X[i], beta); for (let a = 0; a < q; a++) zr[a] += Z[i][a] * r; }
      const bk = range(q, a => { let s = 0; for (let c = 0; c < q; c++) s += W[a][c] * zr[c]; return s / sigma2; }); b[k] = bk;
      for (let a = 0; a < q; a++) for (let c = 0; c < q; c++) sumBB[a][c] += bk[a] * bk[c] + W[a][c];
      for (const i of rows[k]) sse += (y[i] - dot(X[i], beta) - dot(Z[i], bk)) ** 2;
      for (let a = 0; a < q; a++) for (let c = 0; c < q; c++) sse += ZtZ[k][a][c] * W[c][a];
    }
    const nD = sumBB.map(r => r.map(v => v / m)), ns2 = sse / N, nbeta = qrSolve(X, y.map((v, i) => v - dot(Z[i], b[g[i]]))).beta;
    let ch = Math.abs(ns2 - sigma2) / (sigma2 + 1e-12); for (let a = 0; a < q; a++) for (let c = 0; c < q; c++) ch = Math.max(ch, Math.abs(nD[a][c] - Dm[a][c]) / (Math.abs(Dm[a][c]) + 1e-8));
    nbeta.forEach((v, j) => { ch = Math.max(ch, Math.abs(v - beta[j]) / (Math.abs(beta[j]) + 1e-8)); });
    Dm = nD; sigma2 = ns2; beta = nbeta; if (ch < o.tol) { iter++; break; }
  }
  return { beta, D: Dm, sigma2, b, iter };
};
/** one-way random-effects summary for groups of values: ANOVA estimators of the variance components and shrunken means */
S.randomIntercept = function (groups) {
  const a = S.anova1(groups), k = groups.length, N = sum(groups.map(g => g.length)), n0 = (N - sum(groups.map(g => g.length ** 2)) / N) / (k - 1);
  const sigma2 = a.msw, tau2 = Math.max(0, (a.msb - a.msw) / n0), grand = S.mean([].concat(...groups));
  const means = groups.map(S.mean), w = groups.map(g => (tau2 > 0 ? tau2 / (tau2 + sigma2 / g.length) : 0));
  const muhat = tau2 > 0 ? sum(means.map((mn, i) => mn / (tau2 + sigma2 / groups[i].length))) / sum(groups.map(g => 1 / (tau2 + sigma2 / g.length))) : grand;
  return { sigma2, tau2, icc: tau2 / (tau2 + sigma2), mu: muhat, means, weights: w, shrunk: means.map((mn, i) => muhat + w[i] * (mn - muhat)) };
};

/* ------------------------------------------------------------------ time series */
S.acf = function (x, maxLag) { const n = x.length, m = S.mean(x); let c0 = 0; for (let i = 0; i < n; i++) c0 += (x[i] - m) ** 2; return range(maxLag + 1, k => { let s = 0; for (let i = 0; i + k < n; i++) s += (x[i] - m) * (x[i + k] - m); return s / c0; }); };
S.pacf = function (x, maxLag) {                  // Durbin–Levinson on the sample autocorrelations
  const r = S.acf(x, maxLag), out = [1]; let phi = [];
  for (let k = 1; k <= maxLag; k++) {
    let num = r[k], den = 1; for (let j = 1; j < k; j++) { num -= phi[j - 1] * r[k - j]; den -= phi[j - 1] * r[j]; }
    const pkk = num / den, nphi = phi.map((v, j) => v - pkk * phi[k - 2 - j]); nphi.push(pkk); phi = nphi; out.push(pkk);
  }
  return out;
};
S.movingAverage = function (x, w) {              // centred; for even w the usual 2×w average
  const n = x.length, out = new Array(n).fill(NaN), h = Math.floor(w / 2);
  for (let i = h; i < n - h; i++) { let s = 0; if (w % 2) { for (let k = -h; k <= h; k++) s += x[i + k]; out[i] = s / w; } else { for (let k = -h + 1; k < h; k++) s += x[i + k]; s += 0.5 * (x[i - h] + x[i + h]); out[i] = s / w; } }
  return out;
};
S.decompose = function (x, period, multiplicative) {
  const trend = S.movingAverage(x, period), det = x.map((v, i) => (isNaN(trend[i]) ? NaN : multiplicative ? v / trend[i] : v - trend[i]));
  let seas = range(period, k => { const vals = det.filter((v, i) => i % period === k && !isNaN(v)); return S.mean(vals); });
  const adj = S.mean(seas); seas = seas.map(v => (multiplicative ? v / adj : v - adj));
  const seasonal = x.map((_, i) => seas[i % period]);
  return { trend, seasonal, seasonalIndex: seas, remainder: x.map((v, i) => (isNaN(trend[i]) ? NaN : multiplicative ? v / (trend[i] * seasonal[i]) : v - trend[i] - seasonal[i])) };
};
S.ses = function (x, alpha) { const level = [x[0]]; for (let i = 1; i < x.length; i++) level.push(alpha * x[i] + (1 - alpha) * level[i - 1]); return level; };
/** additive Holt–Winters; returns one-step-ahead fitted values and a forecast function */
S.holtWinters = function (x, period, alpha, beta, gamma) {
  let level = S.mean(x.slice(0, period)), trend = (S.mean(x.slice(period, 2 * period)) - level) / period; const seas = x.slice(0, period).map(v => v - level), fitted = [];
  for (let i = 0; i < x.length; i++) {
    const s = seas[i % period]; fitted.push(level + trend + s);
    const nl = alpha * (x[i] - s) + (1 - alpha) * (level + trend); trend = beta * (nl - level) + (1 - beta) * trend; seas[i % period] = gamma * (x[i] - nl) + (1 - gamma) * s; level = nl;
  }
  const n = x.length;
  return { fitted, forecast: h => range(h, k => level + (k + 1) * trend + seas[(n + k) % period]) };
};

/* ------------------------------------------------------------------ multivariate */
S.covMatrix = function (X, corr) { const p = X[0].length, cols = range(p, j => X.map(r => r[j])); return range(p, i => range(p, j => (corr ? S.cor(cols[i], cols[j]) : S.cov(cols[i], cols[j])))); };
/** principal component analysis; scale = true works on the correlation matrix (standardised variables) */
S.pca = function (X, scale) {
  const p = X[0].length, m = range(p, j => S.mean(X.map(r => r[j]))), s = range(p, j => (scale ? S.sd(X.map(r => r[j])) : 1));
  const Z = X.map(r => r.map((v, j) => (v - m[j]) / s[j])), e = S.eigSym(S.covMatrix(Z, false));
  for (let k = 0; k < p; k++) { let big = 0; for (let i = 0; i < p; i++) if (Math.abs(e.vectors[i][k]) > Math.abs(e.vectors[big][k])) big = i; if (e.vectors[big][k] < 0) for (let i = 0; i < p; i++) e.vectors[i][k] *= -1; }
  const tot = sum(e.values);
  return { values: e.values, ratio: e.values.map(v => v / tot), loadings: e.vectors, scores: Z.map(r => range(p, k => { let sc = 0; for (let j = 0; j < p; j++) sc += r[j] * e.vectors[j][k]; return sc; })), mean: m, sd: s, Z };
};
const dist2 = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += (a[i] - b[i]) ** 2; return s; };
S.dist2 = dist2;
S.kmeansInit = function (X, k, rng) {            // k-means++ seeding
  const c = [X[rng.int(X.length)].slice()];
  while (c.length < k) { const d = X.map(x => Math.min(...c.map(cc => dist2(x, cc)))), tot = sum(d); let w = rng.u() * tot, i = 0; while (i < X.length - 1 && (w -= d[i]) > 0) i++; c.push(X[i].slice()); }
  return c;
};
S.kmeansStep = function (X, centers) {
  const labels = X.map(x => { let b = 0, bd = Infinity; centers.forEach((c, j) => { const d = dist2(x, c); if (d < bd) { bd = d; b = j; } }); return b; });
  const nc = centers.map((c, j) => { const pts = X.filter((_, i) => labels[i] === j); return pts.length ? range(c.length, d => S.mean(pts.map(pt => pt[d]))) : c.slice(); });
  const inertia = sum(X.map((x, i) => dist2(x, nc[labels[i]])));
  return { labels, centers: nc, inertia };
};
S.kmeans = function (X, k, rng, maxIter = 100) {
  let centers = S.kmeansInit(X, k, rng), res = null, prev = null;
  for (let it = 0; it < maxIter; it++) { res = S.kmeansStep(X, centers); centers = res.centers; const key = res.labels.join(""); if (key === prev) break; prev = key; }
  return res;
};
/** agglomerative clustering; method: single | complete | average | ward. Returns merges like SciPy's linkage matrix. */
S.hclust = function (X, method) {
  const n = X.length, act = range(n), size = range(n, () => 1), id = range(n), merges = [];
  const Dm = range(n, i => range(n, j => (method === "ward" ? dist2(X[i], X[j]) : Math.sqrt(dist2(X[i], X[j])))));
  let alive = n;
  while (alive > 1) {
    let bi = -1, bj = -1, bd = Infinity;
    for (let a = 0; a < n; a++) { if (act[a] < 0) continue; for (let b2 = a + 1; b2 < n; b2++) { if (act[b2] < 0) continue; if (Dm[a][b2] < bd) { bd = Dm[a][b2]; bi = a; bj = b2; } } }
    merges.push({ a: id[bi], b: id[bj], height: method === "ward" ? Math.sqrt(bd) : bd, size: size[bi] + size[bj] });
    for (let k = 0; k < n; k++) {
      if (act[k] < 0 || k === bi || k === bj) continue;
      const dki = Dm[k][bi], dkj = Dm[k][bj]; let nd;
      if (method === "single") nd = Math.min(dki, dkj);
      else if (method === "complete") nd = Math.max(dki, dkj);
      else if (method === "average") nd = (size[bi] * dki + size[bj] * dkj) / (size[bi] + size[bj]);
      else nd = ((size[bi] + size[k]) * dki + (size[bj] + size[k]) * dkj - size[k] * bd) / (size[bi] + size[bj] + size[k]);
      Dm[k][bi] = Dm[bi][k] = nd;
    }
    size[bi] += size[bj]; id[bi] = n + merges.length - 1; act[bj] = -1; alive--;
  }
  return merges;
};
/** cut a dendrogram (merges from hclust) into k clusters; returns a label per original point */
S.cutree = function (merges, n, k) {
  const parent = range(2 * n - 1, i => i), find = i => { while (parent[i] !== i) i = parent[i]; return i; };
  for (let m = 0; m < n - k; m++) { parent[find(merges[m].a)] = n + m; parent[find(merges[m].b)] = n + m; }
  const roots = {}; let c = 0; return range(n, i => { const r = find(i); if (!(r in roots)) roots[r] = c++; return roots[r]; });
};

/* ------------------------------------------------------------------ small utilities used by several labs */
S.rocPoints = function (scores, labels) {        // returns points sorted by threshold descending, plus the AUC
  const idx = range(scores.length).sort((i, j) => scores[j] - scores[i]), P = sum(labels), N = labels.length - P; let tp = 0, fp = 0; const pts = [{ fpr: 0, tpr: 0, thr: Infinity }];
  for (let i = 0; i < idx.length; i++) { if (labels[idx[i]]) tp++; else fp++; if (i === idx.length - 1 || scores[idx[i + 1]] !== scores[idx[i]]) pts.push({ fpr: fp / N, tpr: tp / P, thr: scores[idx[i]] }); }
  let auc = 0; for (let i = 1; i < pts.length; i++) auc += (pts[i].fpr - pts[i - 1].fpr) * (pts[i].tpr + pts[i - 1].tpr) / 2;
  return { pts, auc };
};
S.bootstrapCI = function (data, stat, rng, B = 2000, conf = 0.95) { const vals = range(B, () => stat(rng.resample(data))).sort((a, b) => a - b); return { lo: S.quantileSorted(vals, (1 - conf) / 2), hi: S.quantileSorted(vals, 1 - (1 - conf) / 2), vals }; };

/* ------------------------------------------------------------------ missing data: multiple imputation (units 18) */
/** Cholesky factor (lower triangle) of a symmetric positive-definite matrix */
S.chol = function (A) {
  const n = A.length, Lm = range(n, () => range(n, () => 0));
  for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) {
    let s = A[i][j]; for (let k = 0; k < j; k++) s -= Lm[i][k] * Lm[j][k];
    Lm[i][j] = i === j ? Math.sqrt(Math.max(s, 0)) : s / Lm[j][j];
  }
  return Lm;
};
/** one "proper" imputation from a normal linear model y ~ X fitted to the rows with miss[i] false:
    draws sigma² and the coefficients from their posterior, then the missing y with noise. Returns a completed copy of y. */
S.imputeDraw = function (y, X, miss, rng) {
  const io = [], im = []; miss.forEach((m, i) => (m ? im : io).push(i));
  const f = S.ols(io.map(i => X[i]), io.map(i => y[i])), df = f.df, p = X[0].length;
  const s2 = f.s2 * df / rng.chisq(df), Lc = S.chol(f.XtXi.map(r => r.map(v => v * s2))), z = range(p, () => rng.norm());
  const b = f.b.map((bj, j) => bj + sum(range(j + 1, k => Lc[j][k] * z[k]))), s = Math.sqrt(s2), out = y.slice();
  im.forEach(i => { out[i] = dot(X[i], b) + rng.norm(0, s); });
  return out;
};
/** Rubin's rules: pool m estimates (est) and their squared standard errors (vars) */
S.rubin = function (est, vars) {
  const m = est.length, q = S.mean(est), W = S.mean(vars), B = S.variance(est), T = W + (1 + 1 / m) * B;
  const r = (1 + 1 / m) * B / W, df = B > 0 ? (m - 1) * (1 + 1 / r) ** 2 : Infinity;
  return { m, est: q, W, B, T, se: Math.sqrt(T), df, fmi: (1 + 1 / m) * B / T };
};

/* ------------------------------------------------------------------ meta-analysis (unit 19) */
/** inverse-variance meta-analysis of effects y with squared standard errors v:
    common effect, heterogeneity (Q, I², DerSimonian–Laird tau²), random effects and the prediction interval */
S.meta = function (y, v, level = 0.95) {
  const k = y.length, w = v.map(a => 1 / a), sw = sum(w), ce = sum(y.map((a, i) => w[i] * a)) / sw, seCE = Math.sqrt(1 / sw);
  const Q = sum(y.map((a, i) => w[i] * (a - ce) ** 2)), df = k - 1, I2 = Q > df ? (Q - df) / Q : 0;
  const tau2 = Math.max(0, (Q - df) / (sw - sum(w.map(a => a * a)) / sw));
  const ws = v.map(a => 1 / (a + tau2)), sws = sum(ws), re = sum(y.map((a, i) => ws[i] * a)) / sws, seRE = Math.sqrt(1 / sws);
  const z = D.norm.q(1 - (1 - level) / 2), tq = k > 2 ? D.t.q(1 - (1 - level) / 2, k - 2) : NaN, h = tq * Math.sqrt(tau2 + seRE * seRE);
  return { k, w, ws, ce, seCE, ciCE: [ce - z * seCE, ce + z * seCE], Q, df, pQ: D.chi2.sf(Q, df), I2, tau2, re, seRE, ciRE: [re - z * seRE, re + z * seRE], pi: [re - h, re + h] };
};
/** random-effects meta-regression on one moderator x; residual tau² by the method of moments */
S.metareg = function (y, v, x) {
  const k = y.length, X = x.map(a => [1, a]), w = v.map(a => 1 / a), fe = S.ols(X, y, w), QE = fe.rss;
  const A = [[0, 0], [0, 0]], A2 = [[0, 0], [0, 0]];
  X.forEach((r, i) => { for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { A[a][b] += w[i] * r[a] * r[b]; A2[a][b] += w[i] * w[i] * r[a] * r[b]; } });
  const M = S.matmul(S.inv(A), A2), tr = sum(w) - (M[0][0] + M[1][1]), tau2 = Math.max(0, (QE - (k - 2)) / tr);
  const ws = v.map(a => 1 / (a + tau2)), Bm = [[0, 0], [0, 0]], c = [0, 0];
  X.forEach((r, i) => { for (let a = 0; a < 2; a++) { c[a] += ws[i] * r[a] * y[i]; for (let b = 0; b < 2; b++) Bm[a][b] += ws[i] * r[a] * r[b]; } });
  const cov = S.inv(Bm), b = [cov[0][0] * c[0] + cov[0][1] * c[1], cov[1][0] * c[0] + cov[1][1] * c[1]], se = [Math.sqrt(cov[0][0]), Math.sqrt(cov[1][1])];
  return { b, se, cov, tau2, QE, z: b[1] / se[1], p: 2 * D.norm.sf(Math.abs(b[1] / se[1])), ws };
};
/** Egger's regression test for funnel asymmetry: y/se on 1/se; returns the intercept, its standard error and p-value */
S.egger = function (y, se) {
  const f = S.ols(se.map(s => [1, 1 / s]), y.map((a, i) => a / se[i]));
  return { b0: f.b[0], se0: f.se[0], p: f.p[0], slope: f.b[1] };
};

root.SVLStats = S;
if (typeof module !== "undefined" && module.exports) module.exports = S;
})(typeof globalThis !== "undefined" ? globalThis : this);
