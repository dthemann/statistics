// Compares assets/stats.js with SciPy / statsmodels / scikit-learn reference values (tests/reference.json).
// Run from the docs/ folder:  node tests/run_tests.mjs
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const S = require("../assets/stats.js");
const ref = JSON.parse(readFileSync(new URL("./reference.json", import.meta.url)));
let fails = 0, checks = 0, worst = {};
function close(name, got, want, rtol = 1e-9, atol = 1e-12) {
  checks++;
  const ok = (want === null && (got === null || Number.isNaN(got))) || (Number.isFinite(want) ? Math.abs(got - want) <= atol + rtol * Math.abs(want) : got === want);
  const err = Number.isFinite(want) && want !== 0 ? Math.abs(got - want) / Math.abs(want) : Math.abs(got - want);
  const key = name.split("[")[0]; if (!(key in worst) || err > worst[key]) worst[key] = err;
  if (!ok) { fails++; if (fails < 40) console.log(`FAIL ${name}: got ${got}, want ${want}`); }
}
const arr = (name, got, want, rtol, atol) => want.forEach((w, i) => close(`${name}[${i}]`, got[i], w, rtol, atol));
const D = S.d;

ref.lgamma.x.forEach((x, i) => close("lgamma", S.lgamma(x), ref.lgamma.v[i], 1e-12));
arr("norm.cdf", ref.norm.x.map(x => D.norm.cdf(x)), ref.norm.cdf, 1e-11, 1e-300);
arr("norm.sf", ref.norm.x.map(x => D.norm.sf(x)), ref.norm.sf, 1e-11, 1e-300);
arr("norm.pdf", ref.norm.x.map(x => D.norm.pdf(x)), ref.norm.pdf, 1e-12);
arr("norm.q", ref.norm.p.map(p => D.norm.q(p)), ref.norm.q, 1e-9, 1e-9);
for (const r of ref.t) { arr(`t${r.df}.pdf`, r.x.map(x => D.t.pdf(x, r.df)), r.pdf, 1e-10); arr(`t${r.df}.cdf`, r.x.map(x => D.t.cdf(x, r.df)), r.cdf, 1e-9, 1e-14); arr(`t${r.df}.q`, r.p.map(p => D.t.q(p, r.df)), r.q, 1e-7, 1e-300); }
for (const r of ref.chi2) { arr(`chi2_${r.df}.pdf`, r.x.map(x => D.chi2.pdf(x, r.df)), r.pdf, 1e-10); arr(`chi2_${r.df}.cdf`, r.x.map(x => D.chi2.cdf(x, r.df)), r.cdf, 1e-9, 1e-14); arr(`chi2_${r.df}.sf`, r.x.map(x => D.chi2.sf(x, r.df)), r.sf, 1e-9, 1e-14); arr(`chi2_${r.df}.q`, r.p.map(p => D.chi2.q(p, r.df)), r.q, 1e-7, 1e-300); }
for (const r of ref.F) { arr(`F${r.d1}_${r.d2}.pdf`, r.x.map(x => D.F.pdf(x, r.d1, r.d2)), r.pdf, 1e-9); arr(`F.cdf`, r.x.map(x => D.F.cdf(x, r.d1, r.d2)), r.cdf, 1e-9, 1e-14); arr(`F.sf`, r.x.map(x => D.F.sf(x, r.d1, r.d2)), r.sf, 1e-9, 1e-14); arr(`F.q`, r.p.map(p => D.F.q(p, r.d1, r.d2)), r.q, 1e-7, 1e-300); }
for (const r of ref.binom) { arr(`binom.pmf`, r.k.map(k => D.binom.pmf(k, r.n, r.pr)), r.pmf, 1e-9, 1e-300); arr(`binom.cdf`, r.k.map(k => D.binom.cdf(k, r.n, r.pr)), r.cdf, 1e-9, 1e-14); }
for (const r of ref.pois) { arr(`pois.pmf`, r.k.map(k => D.pois.pmf(k, r.lam)), r.pmf, 1e-9, 1e-300); arr(`pois.cdf`, r.k.map(k => D.pois.cdf(k, r.lam)), r.cdf, 1e-9, 1e-14); }
for (const r of ref.gamma) { arr(`gamma.pdf`, r.x.map(x => D.gamma.pdf(x, r.k, r.th)), r.pdf, 1e-9, 1e-300); arr(`gamma.cdf`, r.x.map(x => D.gamma.cdf(x, r.k, r.th)), r.cdf, 1e-9, 1e-14); arr(`gamma.q`, r.p.map(p => D.gamma.q(p, r.k, r.th)), r.q, 1e-7, 1e-300); }
for (const r of ref.beta) { arr(`beta.pdf`, r.x.map(x => D.beta.pdf(x, r.a, r.b)), r.pdf, 1e-9, 1e-300); arr(`beta.cdf`, r.x.map(x => D.beta.cdf(x, r.a, r.b)), r.cdf, 1e-8, 1e-14); arr(`beta.q`, r.p.map(p => D.beta.q(p, r.a, r.b)), r.q, 1e-7, 1e-300); }
{ const r = ref.lnorm; arr("lnorm.pdf", r.x.map(x => D.lnorm.pdf(x, r.mu, r.s)), r.pdf, 1e-10); arr("lnorm.cdf", r.x.map(x => D.lnorm.cdf(x, r.mu, r.s)), r.cdf, 1e-10, 1e-14); arr("lnorm.q", r.p.map(p => D.lnorm.q(p, r.mu, r.s)), r.q, 1e-8); }
{ const r = ref.weibull; arr("weibull.pdf", r.x.map(x => D.weibull.pdf(x, r.k, r.lam)), r.pdf, 1e-10, 1e-300); arr("weibull.cdf", r.x.map(x => D.weibull.cdf(x, r.k, r.lam)), r.cdf, 1e-10, 1e-14); arr("weibull.q", r.p.map(p => D.weibull.q(p, r.k, r.lam)), r.q, 1e-7); }

{ const d = ref.desc, x = d.x, y = d.y;
  close("mean", S.mean(x), d.mean); close("var", S.variance(x), d.var); close("sd", S.sd(x), d.sd); close("median", S.median(x), d.median);
  arr("quantile", [0.1, 0.25, 0.75, 0.9].map(p => S.quantile(x, p)), d.q); close("iqr", S.iqr(x), d.iqr); close("mad", S.mad(x), d.mad);
  close("skew", S.skew(x), d.skew); close("kurt", S.kurt(x), d.kurt); arr("ranks", S.ranks(x), d.ranks); close("cor", S.cor(x, y), d.cor); close("spearman", S.spearman(x, y), d.spearman);
  close("trim", S.trimmedMean(x, 0.1), d.trim10); close("cov", S.cov(x, y), d.cov);
  const lr = S.linreg(x, y), L = ref.linreg; close("linreg.b0", lr.b0, L.b0); close("linreg.b1", lr.b1, L.b1); close("linreg.se1", lr.se1, L.se1); close("linreg.se0", lr.se0, L.se0); close("linreg.r", lr.r, L.r); close("linreg.p", lr.p1, L.p1, 1e-8); }
{ const o = ref.ols, m = S.ols(o.X, o.y); arr("ols.b", m.b, o.b, 1e-9); arr("ols.se", m.se, o.se, 1e-9); arr("ols.p", m.p, o.p, 1e-7, 1e-14); close("ols.r2", m.r2, o.r2); close("ols.adjR2", m.adjR2, o.adjR2); close("ols.sigma", m.sigma, o.sigma); arr("ols.hat", m.hat, o.hat, 1e-9);
  arr("ridge", S.ridge(ref.ridge.Z, ref.ridge.yc, ref.ridge.lambda), ref.ridge.b, 1e-9); arr("lasso", S.lasso(ref.ridge.Z, ref.ridge.yc, ref.lasso.lambda), ref.lasso.b, 1e-6, 1e-8); }
{ const g = ref.glm, b = S.glm(g.X, g.yb, "binomial"), p = S.glm(g.X, g.yp, "poisson", g.offset);
  arr("logit.b", b.b, g.bb, 1e-7); arr("logit.se", b.se, g.seb, 1e-6); close("logit.ll", b.ll, g.llb, 1e-9); arr("poisson.b", p.b, g.bp, 1e-7); arr("poisson.se", p.se, g.sep, 1e-6); close("poisson.ll", p.ll, g.llp, 1e-9); }
{ const t = ref.tests, t1 = S.tTest1(t.a, 50), w = S.welch(t.a, t.b), st = S.studentT(t.a, t.b), pz = S.propZ(48, 1000, 72, 1000), c2 = S.chi2Table(t.table), an = S.anova1(t.groups), mw = S.mannWhitney(t.ar, t.br);
  close("t1.t", t1.t, t.t1[0]); close("t1.p", t1.p, t.t1[1], 1e-8); arr("t1.ci", t1.ci(0.95), t.t1ci, 1e-8);
  close("welch.t", w.t, t.welch[0]); close("welch.p", w.p, t.welch[1], 1e-8); close("welch.df", w.df, t.welch[2]); arr("welch.ci", w.ci(0.95), t.welch.slice(3), 1e-8);
  close("student.t", st.t, t.student[0]); close("student.p", st.p, t.student[1], 1e-8); close("propz.z", pz.z, t.propz[0]); close("propz.p", pz.p, t.propz[1], 1e-8);
  close("chi2", c2.chi2, t.chi2[0]); close("chi2.p", c2.p, t.chi2[1], 1e-8); close("chi2.df", c2.df, t.chi2[2]); close("cramersV", c2.cramersV, t.cramersV);
  close("anova.F", an.F, t.anova[0]); close("anova.p", an.p, t.anova[1], 1e-8); close("mw.U", mw.U, t.mw[0]); close("mw.p", mw.p, t.mw[1], 1e-8);
  close("fisher1", S.fisher(14, 8, 6, 15).p, t.fisher[0], 1e-8); close("fisher2", S.fisher(3, 9, 11, 4).p, t.fisher[1], 1e-8);
  arr("wilson", S.wilson(412, 500), t.wilson, 1e-9); arr("wilson0", S.wilson(0, 60), t.wilson0, 1e-9, 1e-15); arr("wald", S.wald(412, 500), t.wald, 1e-9);
  close("power", S.powerTwoSample(0.5, 30), t.power, 1e-8); close("nreq", S.nTwoSample(0.3), t.nreq, 1e-3); }
{ const s = ref.surv, km = S.km(s.t6, s.e6);
  arr("km.t", km.steps.map(v => v.t), s.km_t); arr("km.s", km.steps.map(v => v.s), s.km_s, 1e-10); arr("km.se", km.steps.map(v => v.se), s.km_se, 1e-10);
  const lr = S.logrank(s.t6, s.e6, s.tp, s.ep); close("logrank.chi2", lr.chi2, s.logrank[0], 1e-9); close("logrank.p", lr.p, s.logrank[1], 1e-7);
  const tt = s.t6.concat(s.tp), ee = s.e6.concat(s.ep), gg = s.t6.map(() => 0).concat(s.tp.map(() => 1));
  const cx = S.coxph(tt, ee, gg.map(v => [v])); close("cox.b", cx.b[0], s.cox_b, 1e-7); close("cox.se", cx.se[0], s.cox_se, 1e-6);
  const cx2 = S.coxph(tt, ee, gg.map((v, i) => [v, s.age[i]])); arr("cox2.b", cx2.b, s.cox2_b, 1e-6); arr("cox2.se", cx2.se, s.cox2_se, 1e-5); }
{ const m = ref.lmm, X = m.t.map(t => [1, t]);
  const ri = S.lmm(m.y, X, m.t.map(() => [1]), m.g, { tol: 1e-12, maxIter: 20000 }); arr("lmm.ri.beta", ri.beta, m.ri_beta, 1e-5); close("lmm.ri.tau2", ri.D[0][0], m.ri_tau2, 2e-4); close("lmm.ri.s2", ri.sigma2, m.ri_s2, 2e-4); arr("lmm.ri.b", ri.b.map(v => v[0]), m.ri_b, 2e-3, 2e-3);
  const rs = S.lmm(m.y, X, X, m.g, { tol: 1e-12, maxIter: 20000 }); arr("lmm.rs.beta", rs.beta, m.rs_beta, 1e-4); close("lmm.rs.s2", rs.sigma2, m.rs_s2, 1e-3);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) close("lmm.rs.D", rs.D[i][j], m.rs_D[i][j], 5e-3, 5e-3); }
{ const t = ref.ts; arr("acf", S.acf(t.x, 15), t.acf, 1e-9); arr("pacf", S.pacf(t.x, 15), t.pacf, 1e-8);
  const d = S.decompose(t.x, 12, false); t.trend.forEach((w, i) => close(`trend[${i}]`, d.trend[i], w, 1e-9)); arr("seasonal", d.seasonalIndex, t.seasonal, 1e-9); }
{ const m = ref.mv, e = S.eigSym(S.covMatrix(m.X)); arr("eig", e.values, m.eig, 1e-9);
  const pc = S.pca(m.X, true); arr("pca.ratio", pc.ratio, m.pca_ratio, 1e-9); arr("pca.var", pc.values, m.pca_var, 1e-9);
  for (let k = 0; k < 5; k++) for (let j = 0; j < 5; j++) close("pca.load", Math.abs(pc.loadings[j][k]), m.pca_load_abs[j][k], 1e-7, 1e-9);
  for (const mth of ["single", "complete", "average", "ward"]) {
    const mg = S.hclust(m.Xh, mth); arr(`hclust.${mth}`, mg.map(v => v.height), m.link[mth], 1e-9);
    const lab = S.cutree(mg, m.Xh.length, 3), want = m.cut3[mth]; let same = true;
    for (let i = 0; i < lab.length; i++) for (let j = 0; j < i; j++) if ((lab[i] === lab[j]) !== (want[i] === want[j])) same = false;
    checks++; if (!same) { fails++; console.log("FAIL cutree " + mth); } } }

{ const M = ref.meta;
  for (const key of ["bcg", "sim"]) { const r = M[key], m = S.meta(r.y, r.v);
    close(`meta.${key}.ce`, m.ce, r.ce, 1e-10); close(`meta.${key}.seCE`, m.seCE, r.seCE, 1e-10); close(`meta.${key}.re`, m.re, r.re, 1e-10); close(`meta.${key}.seRE`, m.seRE, r.seRE, 1e-10);
    close(`meta.${key}.tau2`, m.tau2, r.tau2, 1e-10, 1e-14); close(`meta.${key}.Q`, m.Q, r.Q, 1e-10); close(`meta.${key}.I2`, m.I2, r.I2, 1e-10, 1e-14); arr(`meta.${key}.pi`, m.pi, r.pi, 1e-8); }
  const mr = S.metareg(M.bcg.y, M.bcg.v, M.lat); arr("metareg.b", mr.b, M.reg_b, 1e-9); arr("metareg.se", mr.se, M.reg_se, 1e-9); close("metareg.tau2", mr.tau2, M.reg_tau2, 1e-9);
  const e = S.egger(M.egger.y, M.egger.se); close("egger.b0", e.b0, M.egger.b0, 1e-9); close("egger.se0", e.se0, M.egger.se0, 1e-9); close("egger.p", e.p, M.egger.p, 1e-7);
  const rb = S.rubin(M.rubin.q, M.rubin.u); close("rubin.est", rb.est, M.rubin.est, 1e-12); close("rubin.T", rb.T, M.rubin.T, 1e-10); close("rubin.df", rb.df, M.rubin.df, 1e-9); close("rubin.fmi", rb.fmi, M.rubin.fmi, 1e-10); }
// imputation draws: with nothing to learn from but the model, completed values must reproduce the model's mean and spread
{ const r = S.rng(777), n = 4000, X = S.range(n, () => [1, r.norm(0, 1)]), y = X.map(x => 2 + 3 * x[1] + r.norm(0, 1.5)), miss = X.map(() => r.u() < 0.4);
  const out = S.imputeDraw(y, X, miss, r), im = out.filter((_, i) => miss[i]), xm = X.filter((_, i) => miss[i]), res = im.map((v, i) => v - 2 - 3 * xm[i][1]);
  checks += 2; if (Math.abs(S.mean(res)) > 0.15) { fails++; console.log("FAIL imputeDraw mean " + S.mean(res)); } if (Math.abs(S.sd(res) - 1.5) > 0.1) { fails++; console.log("FAIL imputeDraw sd " + S.sd(res)); } }

// random-number generators: moments of large seeded samples against theory (4 standard errors)
{ const r = S.rng(12345), N = 200000, mom = (f, mu, v, name) => { const xs = S.range(N, f), m = S.mean(xs), s2 = S.variance(xs); checks += 2;
    if (Math.abs(m - mu) > 4 * Math.sqrt(v / N)) { fails++; console.log(`FAIL rng ${name} mean ${m} vs ${mu}`); }
    if (Math.abs(s2 - v) / v > 0.03) { fails++; console.log(`FAIL rng ${name} var ${s2} vs ${v}`); } };
  mom(() => r.u(), 0.5, 1 / 12, "u"); mom(() => r.norm(3, 2), 3, 4, "norm"); mom(() => r.exp(0.5), 2, 4, "exp"); mom(() => r.gamma(2.5, 2), 5, 10, "gamma"); mom(() => r.gamma(0.4, 1), 0.4, 0.4, "gamma<1");
  mom(() => r.beta(2, 5), 2 / 7, 10 / (49 * 8), "beta"); mom(() => r.binom(25, 0.3), 7.5, 5.25, "binom25"); mom(() => r.binom(4000, 0.046), 184, 184 * 0.954, "binom4000"); mom(() => r.binom(300, 0.5), 150, 75, "binom300");
  mom(() => r.pois(3.2), 3.2, 3.2, "pois3"); mom(() => r.pois(120), 120, 120, "pois120"); mom(() => r.t(8), 0, 8 / 6, "t8"); mom(() => r.tri(10, 14, 25), 49 / 3, (100 + 196 + 625 - 140 - 250 - 350) / 18, "tri"); mom(() => r.weibull(1.7, 3), 3 * Math.exp(S.lgamma(1 + 1 / 1.7)), 9 * (Math.exp(S.lgamma(1 + 2 / 1.7)) - Math.exp(2 * S.lgamma(1 + 1 / 1.7))), "weibull");
  const cnt = [0, 0, 0, 0]; for (let i = 0; i < N; i++) cnt[r.binom(3, 0.5)]++; [1, 3, 3, 1].forEach((w, k) => { checks++; if (Math.abs(cnt[k] / N - w / 8) > 0.005) { fails++; console.log("FAIL binom3 pmf"); } }); }

const top = Object.entries(worst).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => `${k} ${v.toExponential(1)}`).join(", ");
console.log(`${checks} checks, ${fails} failed. Largest relative deviations: ${top}`);
process.exit(fails ? 1 : 0);
