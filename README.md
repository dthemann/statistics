# Statistics Deep Dive

A hands-on statistics course in **19 Jupyter notebooks**: 13 core modules and 6 extension modules (plus a start-here
notebook and a solution notebook for every module).
Every concept is explained in detail in the markdown cells, made visible with simulations and plots
(about 160 figures in the lessons, 95 more in the solutions), and applied in **95 real-world use-case exercises**
with fully worked, interpreted solutions.

It comes with an interactive companion, the **Statistics Visual Lab** ([`docs/`](docs/)): 19 units in the browser, one per
notebook, with 114 labs to play with and every formula explained symbol by symbol in plain language.
[`COURSE.md`](COURSE.md) is a study guide that combines both, one topic per week.

## Quick start

```bash
pip install -r requirements.txt
jupyter lab            # then open 00_start_here.ipynb
```

* Python ≥ 3.9 with numpy, pandas, scipy, matplotlib, seaborn, statsmodels, scikit-learn (`ipywidgets` is optional).
* **No internet connection needed**: data are simulated inside the notebooks (seeded, reproducible) or bundled with
  scikit-learn / statsmodels; small classic data sets are typed in directly.
* All notebooks are delivered **already executed**, so every plot is visible immediately — also in VS Code, GitHub or nbviewer.
  Use *Run ▸ Restart Kernel and Run All Cells* to reproduce them.

## Contents

| # | Notebook | Core concepts | Real-world exercises |
|---|---|---|---|
| 0 | `00_start_here` | course map, environment check, how to study | — |
| 1 | `01_descriptive_statistics` | measurement scales, centre, spread, quantiles, shape, outliers, Anscombe | salaries in a job ad · courier service levels · cold-chain sensor log · wine profiling *(real data)* |
| 2 | `02_probability_foundations` | probability rules, conditional probability, Bayes' theorem, expectation, Monte Carlo | spam filter · server reliability · fraud false alarms · warranty pricing · project-deadline risk |
| 3 | `03_probability_distributions` | binomial, Poisson, normal, exponential, log-normal, t/χ²/F, Q–Q plots, fitting | acceptance sampling · call-centre staffing · tolerances · pump failures · insurance tail risk |
| 4 | `04_sampling_lln_clt` | sampling designs & bias, sampling distributions, standard error, LLN, CLT | poll sample size · inventory audit · bottling line · latency alerts · biased survey |
| 5 | `05_estimation_confidence_intervals` | bias/variance/MSE, maximum likelihood, confidence intervals, Wilson, bootstrap | German tank problem · subscriber lifetimes (censoring) · basket value · zero defects · revenue lift |
| 6 | `06_hypothesis_testing` | p-values, type I/II errors, power, t-tests, proportions, permutation tests, effect size | filling machine · blood-pressure trial · fuel additive · checkout A/B test · physiotherapy pilot |
| 7 | `07_anova_nonparametric_chisquare` | one-/two-way ANOVA, Tukey HSD, rank tests, χ² tests, Fisher, RR/OR/NNT | fertiliser trial · channel × discount · app ratings · Benford's law · plan vs. age · migraine trial |
| 8 | `08_experimental_design_power_pitfalls` | randomisation, Simpson's paradox, power, winner's curse, multiple testing, peeking, CUPED, regression to the mean | Berkeley admissions *(real data)* · A/B test duration · 25 segments · optional stopping · CUPED · speed cameras |
| 9 | `09_correlation_simple_regression` | Pearson/Spearman, confounding, least squares, R², confidence vs. prediction bands, diagnostics | ad spend · firefighters · price per m² · gas demand · stopping distance |
| 10 | `10_multiple_regression` | partial effects, omitted-variable bias, dummies, interactions, VIF, influence, robust SEs, cross-validation, ridge/lasso | house prices · pay-gap audit · marketing mix · insurance charges · diabetes progression *(real data)* |
| 11 | `11_logistic_regression_glm` | odds & logit, odds ratios, confusion matrix, ROC/AUC, calibration, cost-based thresholds, Poisson regression | telecom churn · credit scoring · breast-cancer diagnosis *(real data)* · motor-insurance claims |
| 12 | `12_bayesian_statistics` | prior/posterior, conjugate models, credible intervals, Bayesian A/B testing, shrinkage, Metropolis MCMC | product launch · e-mail subject lines · on-call sizing · marketplace ranking · Challenger O-rings *(real data)* |
| 13 | `13_time_series` | trend/seasonality, ACF/PACF, smoothing, STL, stationarity, spurious regression, SARIMA, rolling-origin evaluation | daily orders · tourism seasonality · share prices · electricity demand · retail sales |

### Extension modules

Six further modules follow the same pattern. They build on modules 1 to 11 and can be taken in any order.

| # | Notebook | Core concepts | Real-world exercises |
|---|---|---|---|
| 14 | `14_survival_analysis` | censoring, Kaplan–Meier, log-rank test, hazard ratio, Cox regression, non-proportional hazards, restricted mean survival time | subscriber retention · bearing lifetimes · 6-MP leukaemia trial *(real data)* · heart transplants *(real data)* · delayed treatment effect |
| 15 | `15_causal_inference` | potential outcomes, randomisation, confounder/mediator/collider, adjustment, propensity-score weighting, difference-in-differences, regression discontinuity | loyalty app · hiring paradox · disease-management programme · store remodelling · top-rated badge |
| 16 | `16_mixed_models` | clustered data, intraclass correlation, design effect, random intercepts and slopes, partial pooling, within vs. between effects | reading scores by class · ward ranking · pain trajectories · investment of US firms *(real data)* · exercise and blood pressure |
| 17 | `17_multivariate_methods` | principal components, scree plot, loadings, standardisation, k-means, silhouette, hierarchical clustering | two test results · wine chemistry *(real data)* · customer segments · store types · handwritten digits *(real data)* |
| 18 | `18_missing_data` | missingness patterns, MCAR / MAR / MNAR, complete-case analysis, mean and regression imputation, multiple imputation, Rubin's rules, chained equations, delta adjustment and tipping points, missing indicators for prediction | survey non-response · lab values in a registry · pharmacy panel · trial dropouts (LOCF vs. imputation) · weight-loss app |
| 19 | `19_equivalence_meta_analysis` | equivalence margins, two one-sided tests, bioequivalence, non-inferiority, sample sizes, common- and random-effects meta-analysis, Q / I² / τ², prediction intervals, meta-regression, funnel plots, Egger's test | laboratory analysers (TOST, Bland–Altman) · video consultations · checkout tests in eight countries · BCG vaccine trials *(real data)* · sales-training evidence |

## Interactive companion and study guide

* **[`COURSE.md`](COURSE.md)** — a 19-week plan: for each week the unit of the Visual Lab, the notebook, the exercises and what you can do afterwards.
* **[`docs/`](docs/)** — the Statistics Visual Lab, a static web page without a build step. Open `docs/index.html` in a browser, or switch on
  GitHub Pages for this repository (*Settings → Pages → Deploy from a branch → `main`, folder `/docs`*) to serve it at
  `https://dthemann.github.io/statistics/`. See [`docs/README.md`](docs/README.md) for how it is organised.

## How a module works

1. **Concept** in prose → formula → pitfalls (⚠️).
   All 19 notebooks explain their formulas for readers without prior knowledge: **"In plain words"** says what a formula
   does, without symbols, and **"Reading the formula"** goes through it symbol by symbol.
2. **🤔 Predict first** prompts: commit to an answer before running the next cell.
3. **Visual demonstration**: nearly every idea is simulated and plotted — change the numbers and re-run.
4. **✍️ Exercises — real-world use cases**: one for every core method; each creates its own data and has an empty cell for your work.
5. **Solutions** in `solutions/NN_*_solutions.ipynb`: executed code, plots and a written interpretation.
6. **🔑 Key takeaways + cheat sheet** of the relevant function calls.

Plan 3–5 hours per module and work through them in order.

## Conventions

* Every notebook starts with the same setup cell. `C` is the colour palette (`C[0]` blue, `C[1]` orange, …) and `rng`
  a seeded NumPy generator. Because the name `C` is taken, model formulas avoid patsy's `C(...)`; categorical
  columns are stored as text or pandas categoricals instead.
* Exercise data use their own seeded generators, so your results match the solution notebooks exactly.
* Interactive explorers (modules 3 and 4) use `ipywidgets` if installed and fall back to static plots otherwise.
