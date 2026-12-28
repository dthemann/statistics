"""Reference values for docs/assets/stats.js, computed with SciPy, statsmodels and scikit-learn.
   Run:  python tests/reference.py   (writes tests/reference.json), then  node tests/run_tests.mjs"""
import json, pathlib
import numpy as np, pandas as pd
from scipy import stats, special
from scipy.cluster.hierarchy import linkage, fcluster
import statsmodels.api as sm
from statsmodels.stats.proportion import proportions_ztest, proportion_confint
from statsmodels.stats.power import NormalIndPower
from statsmodels.duration.survfunc import SurvfuncRight, survdiff
from statsmodels.duration.hazard_regression import PHReg
from statsmodels.tsa.stattools import acf, pacf
from statsmodels.tsa.seasonal import seasonal_decompose
from sklearn.linear_model import Ridge, Lasso
from sklearn.decomposition import PCA

rng = np.random.default_rng(20261208)
ref = {}
L = lambda a: np.asarray(a, dtype=float).tolist()

# ---- special functions and distributions
xs = [-6, -3.3, -1.5, -0.2, 0, 0.7, 1.96, 2.5, 4.4, 7.5]
ps = [1e-9, 1e-4, 0.01, 0.025, 0.2, 0.5, 0.8, 0.975, 0.999, 1 - 1e-7]
ref["lgamma"] = {"x": [0.1, 0.5, 1, 2.5, 10, 123.4], "v": L(special.gammaln([0.1, 0.5, 1, 2.5, 10, 123.4]))}
ref["norm"] = {"x": xs, "p": ps, "cdf": L(stats.norm.cdf(xs)), "sf": L(stats.norm.sf(xs)), "pdf": L(stats.norm.pdf(xs)), "q": L(stats.norm.ppf(ps))}
ref["t"] = [{"df": df, "x": xs, "p": ps, "pdf": L(stats.t.pdf(xs, df)), "cdf": L(stats.t.cdf(xs, df)), "q": L(stats.t.ppf(ps, df))} for df in [1, 2.5, 10, 19, 120]]
xp = [0.01, 0.3, 1, 2.2, 5, 11, 30, 80]
ref["chi2"] = [{"df": k, "x": xp, "p": ps, "pdf": L(stats.chi2.pdf(xp, k)), "cdf": L(stats.chi2.cdf(xp, k)), "sf": L(stats.chi2.sf(xp, k)), "q": L(stats.chi2.ppf(ps, k))} for k in [1, 2, 5, 30]]
ref["F"] = [{"d1": a, "d2": b, "x": xp, "p": ps, "pdf": L(stats.f.pdf(xp, a, b)), "cdf": L(stats.f.cdf(xp, a, b)), "sf": L(stats.f.sf(xp, a, b)), "q": L(stats.f.ppf(ps, a, b))} for a, b in [(1, 10), (3, 36), (8, 200)]]
ref["binom"] = [{"n": n, "pr": p, "k": list(range(0, n + 1, max(1, n // 12))), "pmf": L(stats.binom.pmf(range(0, n + 1, max(1, n // 12)), n, p)), "cdf": L(stats.binom.cdf(range(0, n + 1, max(1, n // 12)), n, p))} for n, p in [(10, .3), (100, .5), (80, .02), (1000, .044)]]
ref["pois"] = [{"lam": lam, "k": list(range(0, 40, 3)), "pmf": L(stats.poisson.pmf(range(0, 40, 3), lam)), "cdf": L(stats.poisson.cdf(range(0, 40, 3), lam))} for lam in [0.4, 3, 12.5, 30]]
ref["gamma"] = [{"k": k, "th": th, "x": xp, "p": ps, "pdf": L(stats.gamma.pdf(xp, k, scale=th)), "cdf": L(stats.gamma.cdf(xp, k, scale=th)), "q": L(stats.gamma.ppf(ps, k, scale=th))} for k, th in [(0.5, 2), (2, 1.5), (6, 0.5), (40, 1)]]
xb = [0.001, 0.02, 0.1, 0.3, 0.5, 0.77, 0.95, 0.999]
ref["beta"] = [{"a": a, "b": b, "x": xb, "p": ps, "pdf": L(stats.beta.pdf(xb, a, b)), "cdf": L(stats.beta.cdf(xb, a, b)), "q": L(stats.beta.ppf(ps, a, b))} for a, b in [(0.5, 0.5), (1, 1), (4, 96), (7, 133), (36, 4), (185, 3817)]]
ref["lnorm"] = {"mu": 1.2, "s": 0.8, "x": xp, "p": ps, "pdf": L(stats.lognorm.pdf(xp, 0.8, scale=np.exp(1.2))), "cdf": L(stats.lognorm.cdf(xp, 0.8, scale=np.exp(1.2))), "q": L(stats.lognorm.ppf(ps, 0.8, scale=np.exp(1.2)))}
ref["weibull"] = {"k": 1.7, "lam": 3.0, "x": xp, "p": ps, "pdf": L(stats.weibull_min.pdf(xp, 1.7, scale=3)), "cdf": L(stats.weibull_min.cdf(xp, 1.7, scale=3)), "q": L(stats.weibull_min.ppf(ps, 1.7, scale=3))}

# ---- descriptive statistics
x = np.round(rng.lognormal(3, 0.6, 41), 2); y = np.round(0.4 * x + rng.normal(0, 6, 41), 2); x[5] = x[9]
ref["desc"] = {"x": L(x), "y": L(y), "mean": x.mean(), "var": x.var(ddof=1), "sd": x.std(ddof=1), "median": np.median(x),
               "q": L(np.quantile(x, [0.1, 0.25, 0.75, 0.9])), "iqr": stats.iqr(x), "mad": stats.median_abs_deviation(x, scale="normal"),
               "skew": stats.skew(x), "kurt": stats.kurtosis(x), "ranks": L(stats.rankdata(x)), "cor": stats.pearsonr(x, y)[0], "spearman": stats.spearmanr(x, y)[0],
               "trim10": stats.trim_mean(x, 0.1), "cov": np.cov(x, y)[0, 1]}

# ---- least squares
n = 60; X = np.column_stack([np.ones(n), rng.normal(0, 1, n), rng.normal(5, 2, n), rng.uniform(0, 1, n)]); X[:, 2] += 0.7 * X[:, 1]
yy = X @ np.array([2.0, 1.5, -0.8, 3.0]) + rng.normal(0, 1.3, n)
m = sm.OLS(yy, X).fit()
ref["ols"] = {"X": X.tolist(), "y": L(yy), "b": L(m.params), "se": L(m.bse), "p": L(m.pvalues), "r2": m.rsquared, "adjR2": m.rsquared_adj, "sigma": float(np.sqrt(m.scale)), "hat": L(m.get_influence().hat_matrix_diag)}
lr = stats.linregress(x, y)
ref["linreg"] = {"b0": lr.intercept, "b1": lr.slope, "se1": lr.stderr, "se0": lr.intercept_stderr, "r": lr.rvalue, "p1": lr.pvalue}
Z = (X[:, 1:] - X[:, 1:].mean(0)) / X[:, 1:].std(0, ddof=1); yc = yy - yy.mean()
ref["ridge"] = {"Z": Z.tolist(), "yc": L(yc), "lambda": 7.5, "b": L(Ridge(alpha=7.5, fit_intercept=False).fit(Z, yc).coef_)}
ref["lasso"] = {"lambda": 0.35, "b": L(Lasso(alpha=0.35, fit_intercept=False, tol=1e-12, max_iter=100000).fit(Z, yc).coef_)}

# ---- GLMs
Xg = np.column_stack([np.ones(300), rng.normal(0, 1, 300), rng.binomial(1, 0.4, 300)])
yb = rng.binomial(1, 1 / (1 + np.exp(-(Xg @ np.array([-0.5, 1.2, 0.8])))))
gb = sm.GLM(yb, Xg, family=sm.families.Binomial()).fit()
expo = rng.uniform(0.2, 1.0, 300); yp = rng.poisson(expo * np.exp(Xg @ np.array([0.3, 0.4, -0.6])))
gp = sm.GLM(yp, Xg, family=sm.families.Poisson(), offset=np.log(expo)).fit()
ref["glm"] = {"X": Xg.tolist(), "yb": L(yb), "bb": L(gb.params), "seb": L(gb.bse), "llb": gb.llf, "yp": L(yp), "offset": L(np.log(expo)), "bp": L(gp.params), "sep": L(gp.bse), "llp": gp.llf}

# ---- tests
a = np.round(rng.normal(52, 9, 23), 1); b = np.round(rng.normal(47, 14, 31), 1)
t1 = stats.ttest_1samp(a, 50); w = stats.ttest_ind(a, b, equal_var=False); st = stats.ttest_ind(a, b, equal_var=True); ci = w.confidence_interval()
z, pz = proportions_ztest([48, 72], [1000, 1000])
tab = np.array([[120, 90, 40], [110, 160, 80], [70, 150, 180]]); c2 = stats.chi2_contingency(tab, correction=False)
groups = [np.round(rng.normal(mu, 4, k), 2) for mu, k in [(20, 10), (23, 12), (26, 9), (21, 11)]]
fo = stats.f_oneway(*groups); ar, br = np.round(a), np.round(b); mw = stats.mannwhitneyu(ar, br, alternative="two-sided", method="asymptotic", use_continuity=True)
ref["tests"] = {"a": L(a), "b": L(b), "ar": L(ar), "br": L(br), "t1": [t1.statistic, t1.pvalue], "t1ci": L(t1.confidence_interval()), "welch": [w.statistic, w.pvalue, w.df, ci.low, ci.high], "student": [st.statistic, st.pvalue],
                "propz": [z, pz], "table": tab.tolist(), "chi2": [c2[0], c2[1], int(c2[2])], "cramersV": float(stats.contingency.association(tab, method="cramer")),
                "groups": [L(g) for g in groups], "anova": [fo.statistic, fo.pvalue], "mw": [mw.statistic, mw.pvalue], "fisher": [stats.fisher_exact([[14, 8], [6, 15]])[1], stats.fisher_exact([[3, 9], [11, 4]])[1]],
                "wilson": L(proportion_confint(412, 500, method="wilson")), "wilson0": L(proportion_confint(0, 60, method="wilson")), "wald": L(proportion_confint(412, 500, method="normal")),
                "power": NormalIndPower().power(0.5, 30, 0.05, ratio=1, alternative="two-sided"), "nreq": NormalIndPower().solve_power(0.3, power=0.8, alpha=0.05, ratio=1)}

# ---- survival: Freireich et al. (1963) 6-MP trial, weeks in remission (1 = relapse observed)
t6 = [6, 6, 6, 6, 7, 9, 10, 10, 11, 13, 16, 17, 19, 20, 22, 23, 25, 32, 32, 34, 35]; e6 = [1, 1, 1, 0, 1, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0]
tp_ = [1, 1, 2, 2, 3, 4, 4, 5, 5, 8, 8, 8, 8, 11, 11, 12, 12, 15, 17, 22, 23]; ep_ = [1] * 21
sf = SurvfuncRight(t6, e6)
tt = np.array(t6 + tp_, float); ee = np.array(e6 + ep_); gg = np.array([0] * 21 + [1] * 21)
chi, plr = survdiff(tt, ee, gg)
ph = PHReg(tt, gg.reshape(-1, 1).astype(float), status=ee, ties="breslow").fit()
age = rng.normal(60, 8, 42); ph2 = PHReg(tt, np.column_stack([gg, (age - 60) / 10]), status=ee, ties="breslow").fit()
ref["surv"] = {"t6": t6, "e6": e6, "tp": tp_, "ep": ep_, "km_t": L(sf.surv_times), "km_s": L(sf.surv_prob), "km_se": L(sf.surv_prob_se), "logrank": [chi, plr],
               "cox_b": float(ph.params[0]), "cox_se": float(ph.bse[0]), "age": L((age - 60) / 10), "cox2_b": L(ph2.params), "cox2_se": L(ph2.bse)}

# ---- linear mixed model (ML)
mgrp, per = 25, 7; gid = np.repeat(np.arange(mgrp), per); tt2 = np.tile(np.arange(per), mgrp).astype(float)
b0 = rng.normal(0, 2.0, mgrp); b1 = rng.normal(0, 0.6, mgrp)
ym = 10 + 1.5 * tt2 + b0[gid] + b1[gid] * tt2 + rng.normal(0, 1.0, mgrp * per)
df = pd.DataFrame({"y": ym, "t": tt2, "g": gid})
mi = sm.MixedLM.from_formula("y ~ t", df, groups="g").fit(reml=False, method="lbfgs")
ms = sm.MixedLM.from_formula("y ~ t", df, groups="g", re_formula="~t").fit(reml=False, method="lbfgs")
ref["lmm"] = {"y": L(ym), "t": L(tt2), "g": gid.tolist(), "ri_beta": L(mi.fe_params), "ri_tau2": float(mi.cov_re.iloc[0, 0]), "ri_s2": float(mi.scale),
              "rs_beta": L(ms.fe_params), "rs_D": ms.cov_re.values.tolist(), "rs_s2": float(ms.scale), "ri_b": L([mi.random_effects[k].iloc[0] for k in range(mgrp)])}

# ---- time series
ts = np.cumsum(rng.normal(0, 1, 120)) * 0.3 + 10 + 3 * np.sin(2 * np.pi * np.arange(120) / 12) + rng.normal(0, 0.8, 120)
dec = seasonal_decompose(ts, model="additive", period=12)
ref["ts"] = {"x": L(ts), "acf": L(acf(ts, nlags=15, adjusted=False, fft=False)), "pacf": L(pacf(ts, nlags=15, method="ldb")),
             "trend": [None if np.isnan(v) else float(v) for v in dec.trend], "seasonal": L(dec.seasonal[:12])}

# ---- multivariate
Xm = rng.normal(0, 1, (40, 5)) @ rng.normal(0, 1, (5, 5)) + rng.normal(0, 3, (1, 5))
ev = np.linalg.eigh(np.cov(Xm, rowvar=False))
pc = PCA().fit((Xm - Xm.mean(0)) / Xm.std(0, ddof=1))
Xh = rng.normal(0, 1, (24, 2)) + np.repeat([[0, 0], [4, 1], [1, 5]], 8, axis=0)
ref["mv"] = {"X": Xm.tolist(), "eig": L(ev[0][::-1]), "pca_ratio": L(pc.explained_variance_ratio_), "pca_var": L(pc.explained_variance_), "pca_load_abs": np.abs(pc.components_.T).tolist(),
             "Xh": Xh.tolist(), "link": {mth: L(linkage(Xh, method=mth)[:, 2]) for mth in ["single", "complete", "average", "ward"]},
             "cut3": {mth: fcluster(linkage(Xh, method=mth), 3, criterion="maxclust").tolist() for mth in ["single", "complete", "average", "ward"]}}

# ---- meta-analysis, meta-regression, Egger's test, Rubin's rules (units 18 and 19); a generator of their own keeps the values above unchanged
from statsmodels.stats.meta_analysis import combine_effects
rng2 = np.random.default_rng(20261220)
bcg = np.array([[4, 119, 11, 128], [6, 300, 29, 274], [3, 228, 11, 209], [62, 13536, 248, 12619], [33, 5036, 47, 5761], [180, 1361, 372, 1079], [8, 2537, 10, 619],
                [505, 87886, 499, 87892], [29, 7470, 45, 7232], [17, 1699, 65, 1600], [186, 50448, 141, 27197], [5, 2493, 3, 2338], [27, 16886, 29, 17825]], float)
lat = np.array([44, 55, 42, 52, 13, 44, 19, 13, 27, 42, 18, 33, 33], float)
a_, b_, c_, d_ = bcg.T; yb = np.log((a_ / (a_ + b_)) / (c_ / (c_ + d_))); vb = 1 / a_ - 1 / (a_ + b_) + 1 / c_ - 1 / (c_ + d_)
ym2 = rng2.normal(.3, .25, 9) + rng2.normal(0, .1, 9); vm2 = rng2.uniform(.005, .05, 9)
def meta_ref(y, v):
    r = combine_effects(y, v, method_re="chi2"); f = r.summary_frame(); k = len(y); w = 1 / v; ce = (w * y).sum() / w.sum(); Q = (w * (y - ce) ** 2).sum()
    tq = stats.t.ppf(.975, k - 2); re, se_re = f.loc["random effect", "eff"], f.loc["random effect", "sd_eff"]
    return {"y": L(y), "v": L(v), "ce": float(f.loc["fixed effect", "eff"]), "seCE": float(f.loc["fixed effect", "sd_eff"]), "re": float(re), "seRE": float(se_re),
            "tau2": float(r.tau2), "Q": float(Q), "I2": float(max(0, (Q - (k - 1)) / Q)), "pi": [float(re - tq * np.sqrt(r.tau2 + se_re ** 2)), float(re + tq * np.sqrt(r.tau2 + se_re ** 2))]}
Xr = np.column_stack([np.ones(len(yb)), lat]); W = np.diag(1 / vb); fe = sm.WLS(yb, Xr, weights=1 / vb).fit(); QE = ((1 / vb) * fe.resid ** 2).sum()
P = W - W @ Xr @ np.linalg.inv(Xr.T @ W @ Xr) @ Xr.T @ W; t2r = max(0, (QE - (len(yb) - 2)) / np.trace(P))
Ws = 1 / (vb + t2r); covr = np.linalg.inv(Xr.T @ (Ws[:, None] * Xr)); br = covr @ Xr.T @ (Ws * yb)
ye, se_e = rng2.normal(.2, .3, 20), rng2.uniform(.05, .4, 20); eg = sm.OLS(ye / se_e, sm.add_constant(1 / se_e)).fit()
qs, us = rng2.normal(10, .3, 12), rng2.uniform(.08, .12, 12); mq = len(qs); Bq = qs.var(ddof=1); Wq = us.mean(); Tq = Wq + (1 + 1 / mq) * Bq
ref["meta"] = {"bcg": meta_ref(yb, vb), "sim": meta_ref(ym2, vm2), "lat": L(lat), "reg_b": L(br), "reg_se": L(np.sqrt(np.diag(covr))), "reg_tau2": float(t2r),
               "egger": {"y": L(ye), "se": L(se_e), "b0": float(eg.params[0]), "se0": float(eg.bse[0]), "p": float(eg.pvalues[0])},
               "rubin": {"q": L(qs), "u": L(us), "est": float(qs.mean()), "T": float(Tq), "df": float((mq - 1) * (1 + Wq / ((1 + 1 / mq) * Bq)) ** 2), "fmi": float((1 + 1 / mq) * Bq / Tq)}}

pathlib.Path(__file__).with_name("reference.json").write_text(json.dumps(ref))
print("reference.json written:", len(json.dumps(ref)), "bytes")
