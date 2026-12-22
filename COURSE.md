# Study guide: 19 weeks of statistics

This guide combines the two halves of the course:

* the **notebooks** in this repository (`01_…` to `19_…`, with worked solutions in `solutions/`), where you compute, simulate and solve exercises in Python, and
* the **Statistics Visual Lab** in [`docs/`](docs/), an interactive course in the browser. Each of its 19 units explains the ideas of one notebook in plain language, with labs you can change and with every formula taken apart symbol by symbol.

The pace is **one topic per week**. Weeks 1 to 13 follow the thirteen core notebooks; weeks 14 to 19 are six extension modules.

## How one week works

| Step | What you do | Where | Time |
|---|---|---|---|
| 1. Play | Work through the unit: read the plain-language explanation, run the labs, take the formulas apart, answer the self-check questions | Statistics Visual Lab, unit of the week | about 1 h |
| 2. Read and run | Open the notebook, run every cell, change numbers and seeds. You now read it as revision of ideas you have already seen | notebook of the week | 1.5–2.5 h |
| 3. Do | Solve the five exercises, then compare with the worked solutions, including the interpretation | notebook and `solutions/` | 1.5–2.5 h |

That is four to six hours a week. If a week is short, do step 1 and the first two exercises, and catch up on the rest before starting the next topic: later weeks build on earlier ones.

**Week 3 is the one exception.** Its unit introduces thirteen probability distributions, each with its own story and lab, and takes almost three hours. Its notebook is therefore planned as revision plus three core exercises, so that the week still fits into six hours.

The Visual Lab keeps track of what you have done (page *Study plan*), in the browser you use.

## Opening the Statistics Visual Lab

* **On the web:** once GitHub Pages is switched on for this repository (*Settings → Pages → Deploy from a branch → `main`, folder `/docs`*), the course is served at `https://dthemann.github.io/statistics/`.
* **From a clone:** open `docs/index.html` in a browser. No installation and no build step are needed; an internet connection is needed only for the typesetting of the formulas.

Besides the 19 units it contains a page on **how to read formulas**, a **method chooser** (which method for which question), a **glossary** and a list of **traps**.

## The 19 weeks at a glance

| Week | Part | Visual Lab unit | Notebook | Labs | Exercises |
|---|---|---|---|---|---|
| 1 | I · Foundations | Describing data | [`01_descriptive_statistics`](01_descriptive_statistics.ipynb) | 6 | 1.1–1.4 |
| 2 | I · Foundations | Probability | [`02_probability_foundations`](02_probability_foundations.ipynb) | 5 | 2.1–2.5 |
| 3 | I · Foundations | Distributions | [`03_probability_distributions`](03_probability_distributions.ipynb) | 21 | 3.1–3.5 |
| 4 | II · Inference | Samples and averages | [`04_sampling_lln_clt`](04_sampling_lln_clt.ipynb) | 4 | 4.1–4.5 |
| 5 | II · Inference | Estimates and their uncertainty | [`05_estimation_confidence_intervals`](05_estimation_confidence_intervals.ipynb) | 6 | 5.1–5.5 |
| 6 | II · Inference | Hypothesis testing | [`06_hypothesis_testing`](06_hypothesis_testing.ipynb) | 7 | 6.1–6.5 |
| 7 | II · Inference | More groups, ranks and counts | [`07_anova_nonparametric_chisquare`](07_anova_nonparametric_chisquare.ipynb) | 5 | 7.1–7.6 |
| 8 | II · Inference | Designing studies, avoiding traps | [`08_experimental_design_power_pitfalls`](08_experimental_design_power_pitfalls.ipynb) | 6 | 8.1–8.6 |
| 9 | III · Modelling | Correlation and the regression line | [`09_correlation_simple_regression`](09_correlation_simple_regression.ipynb) | 5 | 9.1–9.5 |
| 10 | III · Modelling | Several influences at once | [`10_multiple_regression`](10_multiple_regression.ipynb) | 5 | 10.1–10.5 |
| 11 | III · Modelling | Yes/no outcomes and counts | [`11_logistic_regression_glm`](11_logistic_regression_glm.ipynb) | 5 | 11.1–11.4 |
| 12 | IV · Beyond | Updating beliefs with data | [`12_bayesian_statistics`](12_bayesian_statistics.ipynb) | 4 | 12.1–12.5 |
| 13 | IV · Beyond | Data over time | [`13_time_series`](13_time_series.ipynb) | 5 | 13.1–13.5 |
| 14 | V · Extensions | Time until something happens | [`14_survival_analysis`](14_survival_analysis.ipynb) | 5 | 14.1–14.5 |
| 15 | V · Extensions | Cause and effect | [`15_causal_inference`](15_causal_inference.ipynb) | 5 | 15.1–15.5 |
| 16 | V · Extensions | Data in groups | [`16_mixed_models`](16_mixed_models.ipynb) | 4 | 16.1–16.5 |
| 17 | V · Extensions | Many variables at once | [`17_multivariate_methods`](17_multivariate_methods.ipynb) | 4 | 17.1–17.5 |
| 18 | V · Extensions | Gaps in the data | [`18_missing_data`](18_missing_data.ipynb) | 5 | 18.1–18.5 |
| 19 | V · Extensions | No worse, and all the evidence together | [`19_equivalence_meta_analysis`](19_equivalence_meta_analysis.ipynb) | 7 | 19.1–19.5 |

Weeks 14 to 19 can be taken in any order. Each of them needs weeks 1 to 11. Week 16 also refers to the shrinkage idea of week 12, and weeks 18 and 19 are easier after week 16 (mixed models).

## Week by week

### Week 1 — Describing data

*What is typical, how much do things vary, and what is unusual?*

**1. Play — Visual Lab, unit 1 (about 55 minutes).** Labs: Mean and median on a seesaw; The standard deviation as a picture; Same average, different promise; One data set, three pictures; Outliers that hide themselves; Anscombe's quartet.
Formulas taken apart: The average, written as a formula; The standard deviation; The interquartile range; How unusual is one value? The z-score and its robust cousin.

**2. Read and run — [`01_descriptive_statistics.ipynb`](01_descriptive_statistics.ipynb).** Types of data · Centre · Spread · Quantiles, boxplots & ECDFs · Shape · Histograms & KDEs · Outliers · Always plot your data · Worked example on real data.

**3. Do — exercises** (solutions: [`solutions/01_descriptive_statistics_solutions.ipynb`](solutions/01_descriptive_statistics_solutions.ipynb)):

* **1.1** What salary should the job ad quote? — *Centre* (HR analytics)
* **1.2** Which courier can promise “delivered within 48 h”? — *Spread* (Logistics)
* **1.3** Cleaning a cold-chain temperature log — *Outliers* (IoT / quality assurance)
* **1.4** Profiling wines from three growers (real data) — *Full EDA* (Food chemistry)

**After this week you can** choose between mean and median, and say why they can tell different stories; describe how spread out data are with the standard deviation, quartiles and the interquartile range; read a histogram, a box plot and an ECDF, and know how each can mislead; flag outliers with a rule that outliers themselves cannot fool; explain why you must always plot your data before trusting a summary.

### Week 2 — Probability

*How do you reason soundly about things that may or may not happen?*

**1. Play — Visual Lab, unit 2 (about 55 minutes).** Labs: Conditional probability as areas; Why the alarm is usually wrong; One contract is a gamble, ten thousand are a business; The birthday problem, solved by simulation; The Monty Hall game.
Formulas taken apart: Conditional probability; Bayes' theorem; The expected value; The square-root law for averages.

**2. Read and run — [`02_probability_foundations.ipynb`](02_probability_foundations.ipynb).** What is probability? · Events & Venn diagrams · The three rules · Conditional probability · Independence · Bayes' theorem · Random variables, E[X], Var[X] · Two famous puzzles · Monte Carlo.

**3. Do — exercises** (solutions: [`solutions/02_probability_foundations_solutions.ipynb`](solutions/02_probability_foundations_solutions.ipynb)):

* **2.1** Build a tiny spam filter — *Bayes' theorem* (E-mail security)
* **2.2** How reliable is the server rack? — *Probability rules* (Reliability engineering)
* **2.3** Why does the fraud team drown in false alarms? — *Base rates* (Banking)
* **2.4** Pricing an extended warranty — *Expectation and variance* (Retail / insurance)
* **2.5** Will the project meet its deadline? — *Monte Carlo* (Project risk management)

**After this week you can** say what a probability means and use the three basic rules: “not”, “or”, “and”; work out a conditional probability and explain why P(A given B) is not P(B given A); use Bayes' theorem with natural frequencies, and never forget the base rate; compute an expected value and explain why averages of many cases are so stable; answer a hard probability question by simulation.

### Week 3 — Distributions

*Which pattern does chance follow in this kind of situation?*

**1. Play — Visual Lab, unit 3 (about 2 h 45 min).** Labs: From single answers to a pattern; One kick at a time; The overbooked flight; Waiting for the first success; Deaths by horse kick, Prussian army, 1875–1894; One story, two distributions; Waiting for the tram; The Galton board; How many men are this tall?; Does the past count? A glass and a tyre; The angler's wait; How good is the newcomer?; The multiplying Galton board; Gosset's rubber ruler; Darts around the bullseye; Two equally consistent bakers; The family tree of the thirteen; Three distributions that often agree; Name that distribution; Distribution explorer; Reading a Q–Q plot.
Formulas taken apart: How uncertain is a yes-or-no outcome?; Average and spread of a count of successes; The binomial probability; First success on try number k; The Poisson probability; Probability as a share of the width; Standardising: the z-score of a normal value; The bell curve itself; Waiting longer than t; No memory; Average and spread of a total waiting time; The beta curve; Typical value and average drift apart; The t value; A sum of squared misses; A ratio of two variances.

*Plan for this week:* The long one: the session takes about 2 h 45 min, in two or three sittings. In the notebook, sections 1 to 6 are revision and exercises 3.1, 3.2 and 3.5 are the core.

**2. Read and run — [`03_probability_distributions.ipynb`](03_probability_distributions.ipynb).** Four functions that describe a distribution · Discrete distributions · The Poisson process · Continuous distributions · $t$, $\chi^2$, $F$ · Summary table · Q–Q plots · Fitting distributions · Interactive explorer.

**3. Do — exercises** (solutions: [`solutions/03_probability_distributions_solutions.ipynb`](solutions/03_probability_distributions_solutions.ipynb)):

* **3.1** Design an acceptance-sampling plan — *Binomial* (Incoming goods inspection)
* **3.2** Staffing a call centre — *Poisson* (Operations)
* **3.3** How many shafts are out of tolerance? — *Normal* (Manufacturing / Six Sigma)
* **3.4** Pump failures in a chemical plant — *Exponential* (Reliability)
* **3.5** How big can a claim get? — *Fitting and tail risk* (Insurance / risk management)

**After this week you can** explain what a distribution is and read its picture: bars, areas and the cumulative curve; tell the story behind each of thirteen distributions and name an everyday example of each; pick a plausible distribution for a new situation by asking what kind of number it is and how it comes about; turn a question such as “how often above 50?” into an area under a curve, with z-scores and the 68–95–99.7 rule; say where each distribution breaks down: clusters, memory, long tails, small samples; judge with a Q–Q plot whether data follow a bell curve.

### Week 4 — Samples and averages

*How can a few hundred cases tell you something about millions?*

**1. Play — Visual Lab, unit 4 (about 55 minutes).** Labs: The sampling machine; Averages settle down; What precision costs; A large survey with the wrong answer.
Formulas taken apart: The standard error of a mean; Margin of error of a share, and the sample size it needs.

**2. Read and run — [`04_sampling_lln_clt.ipynb`](04_sampling_lln_clt.ipynb).** Population vs. sample · Sampling designs · Sampling bias · Sampling distributions · Standard error · LLN · CLT · When the CLT struggles · Other statistics · Interactive explorer.

**3. Do — exercises** (solutions: [`solutions/04_sampling_lln_clt_solutions.ipynb`](solutions/04_sampling_lln_clt_solutions.ipynb)):

* **4.1** How many people must a pollster ask? — *Standard error of a proportion* (Opinion research)
* **4.2** Auditing inventory with 100 store visits — *Sampling designs* (Retail audit)
* **4.3** Monitoring a bottling line — *Sampling distribution of the mean* (Statistical process control)
* **4.4** Can we trust normal-theory alerts on skewed latency? — *CLT in practice* (Site reliability engineering)
* **4.5** A satisfaction survey with 9,000 answers and the wrong result — *Sampling bias* (Customer insights)

**After this week you can** tell a population from a sample, and a parameter from a statistic; explain what a sampling distribution is and compute a standard error; state the law of large numbers and the central limit theorem in your own words; work out how large a sample must be for a given margin of error; recognise sampling bias and explain why more data does not cure it.

### Week 5 — Estimates and their uncertainty

*My sample says 40. How far from 40 might the truth be?*

**1. Play — Visual Lab, unit 5 (about 60 minutes).** Labs: Three recipes for counting tanks; Why divide by n - 1?; Turn the dial until the data are least surprising; A hundred studies, a hundred intervals; When the simple interval fails; The bootstrap: resample your own sample.
Formulas taken apart: Two kinds of error in one number; Maximum-likelihood estimate of an average lifetime with censoring; Confidence interval for a mean; The simple (Wald) interval for a share; The rule of three.

**2. Read and run — [`05_estimation_confidence_intervals.ipynb`](05_estimation_confidence_intervals.ipynb).** What makes an estimator good? · Efficiency & robustness · Maximum likelihood · Confidence interval for a mean · Proportions: Wald vs. Wilson · Differences between groups · The bootstrap · Confidence vs. prediction intervals.

**3. Do — exercises** (solutions: [`solutions/05_estimation_confidence_intervals_solutions.ipynb`](solutions/05_estimation_confidence_intervals_solutions.ipynb)):

* **5.1** The German tank problem — *Bias, variance, MSE* (Intelligence / competitive analysis)
* **5.2** How long do subscribers stay? — *Maximum likelihood* (Subscription business)
* **5.3** What is the average basket value? — *CI for a mean and sample-size planning* (Retail controlling)
* **5.4** Satisfaction rates and “zero defects” — *CI for a proportion* (Quality management)
* **5.5** Did the new recommendation engine lift revenue per visitor? — *Bootstrap* (E-commerce A/B test)

**After this week you can** judge a method of estimating by its bias and its scatter; explain maximum likelihood as “the setting that makes my data least surprising”; build a confidence interval for a mean and say correctly what “95 % confidence” means; choose a sound interval for a share, also when the count is small or zero; use the bootstrap when no formula exists.

### Week 6 — Hypothesis testing

*Could this result be nothing but chance?*

**1. Play — Visual Lab, unit 6 (about 60 minutes).** Labs: The p-value is a tail area; t counts standard errors; α, β and power in one picture; The same study, two thousand times; Paired data: let every van be its own control; A test made of shuffles; Is it real? Is it big enough?
Formulas taken apart: The p-value; The one-sample t statistic; Welch's t statistic for two separate groups; The paired t statistic; The z statistic for two proportions; Cohen's d: the difference in units of spread.

**2. Read and run — [`06_hypothesis_testing.ipynb`](06_hypothesis_testing.ipynb).** The logic of a test · One-sample $t$-test · Errors & power · Two independent groups: Student vs. Welch · Paired data · Proportions · Permutation tests · Statistical vs. practical significance · What a p-value is not · Which test when?.

**3. Do — exercises** (solutions: [`solutions/06_hypothesis_testing_solutions.ipynb`](solutions/06_hypothesis_testing_solutions.ipynb)):

* **6.1** Is the filling machine under-filling? — *One-sample t-test* (Food production)
* **6.2** Does the new drug lower blood pressure? — *Welch two-sample t-test* (Clinical trial)
* **6.3** Does the fuel additive pay off? — *Paired t-test* (Fleet management)
* **6.4** Did the redesigned checkout convert better? — *Two-proportion z-test* (E-commerce A/B test)
* **6.5** A new physiotherapy protocol with a tiny sample — *Permutation test* (Rehabilitation medicine)

**After this week you can** say in one sentence what a p-value is, and what it is not; read the picture behind every test: a null distribution, an observed value and a tail area; explain the two ways a test can be wrong, and the four things that decide its power; pick the right test for one group, two separate groups, before-and-after pairs and yes/no outcomes; build a permutation test by shuffling labels; tell “statistically significant” apart from “large enough to matter”.

### Week 7 — More groups, ranks and counts

*What if there are more than two groups, or the data are not really numbers?*

**1. Play — Visual Lab, unit 7 (about 55 minutes).** Labs: Signal against noise; Does the discount work? It depends; One wild value against two tests; Observed against expected; One trial, four numbers.
Formulas taken apart: The F statistic of a one-way ANOVA; What a rank test measures; The chi-square statistic; Four summaries of a two-by-two table.

**2. Read and run — [`07_anova_nonparametric_chisquare.ipynb`](07_anova_nonparametric_chisquare.ipynb).** The idea of ANOVA · Decomposing variation · Assumptions & effect size · Post-hoc comparisons · Two-way ANOVA & interactions · Rank-based tests · $\chi^2$ goodness of fit · $\chi^2$ test of independence · 2×2 tables: risk, odds, Fisher.

**3. Do — exercises** (solutions: [`solutions/07_anova_nonparametric_chisquare_solutions.ipynb`](solutions/07_anova_nonparametric_chisquare_solutions.ipynb)):

* **7.1** Which fertiliser blend should the cooperative buy? — *One-way ANOVA and Tukey HSD* (Agriculture)
* **7.2** Where does the discount pay off? — *Two-way ANOVA and interaction* (Marketing)
* **7.3** Did the app redesign improve ratings? — *Mann–Whitney U* (Product analytics)
* **7.4** Benford's law and suspicious expense claims — *χ² goodness of fit* (Forensic accounting)
* **7.5** Is the chosen subscription plan related to age? — *χ² test of independence* (Market research)
* **7.6** A small migraine trial — *Fisher's exact test, RR, OR, NNT* (Clinical research)

**After this week you can** explain analysis of variance as a comparison of signal and noise; recognise an interaction: “the effect of one thing depends on another”; say when a rank-based test is the safer choice, and what it gives up; test whether counts in a table differ from what independence would predict; describe a two-by-two table with absolute and relative effect measures.

### Week 8 — Designing studies, avoiding traps

*How do studies go wrong before the first number is analysed?*

**1. Play — Visual Lab, unit 8 (about 60 minutes).** Labs: Berkeley admissions, 1973; How long must the test run?; The winner's curse; Many tests, some real effects; Stopping when it looks good; The cameras that did nothing.
Formulas taken apart: Sample size per group for comparing two averages; The chance of at least one false alarm.

**2. Read and run — [`08_experimental_design_power_pitfalls.ipynb`](08_experimental_design_power_pitfalls.ipynb).** Observational vs. experimental data · Simpson's paradox · Power & sample size · The winner's curse · Multiple testing · Peeking · Variance reduction (CUPED) · Regression to the mean · Experiment checklist.

**3. Do — exercises** (solutions: [`solutions/08_experimental_design_power_pitfalls_solutions.ipynb`](solutions/08_experimental_design_power_pitfalls_solutions.ipynb)):

* **8.1** Was there gender bias in Berkeley's graduate admissions? (real data, 1973) — *Simpson's paradox* (Higher education)
* **8.2** How long must the A/B test run? — *Power analysis* (Product experimentation)
* **8.3** 25 segments, 6 “significant” results: how many are real? — *Multiple testing* (Marketing analytics)
* **8.4** What does “we stop when it's significant” really cost? — *Peeking* (Experimentation platform)
* **8.5** Sharpening an experiment with pre-period data — *CUPED* (Online retail)
* **8.6** Do speed cameras work? — *Regression to the mean* (Road-safety policy)

**After this week you can** explain why randomisation allows causal conclusions and observation does not; recognise Simpson's paradox and resolve it; plan a sample size from the smallest effect worth detecting; explain why small studies that “find something” exaggerate; keep false alarms under control when many tests are run or results are checked repeatedly; spot regression to the mean.

### Week 9 — Correlation and the regression line

*Two things move together. How strongly, by how much, and may I predict one from the other?*

**1. Play — Visual Lab, unit 9 (about 60 minutes).** Labs: What r sees, and what it misses; Do firefighters cause damage?; Find the best line by hand; The average day and tomorrow; What the leftovers reveal.
Formulas taken apart: The correlation coefficient; The least-squares line; R²: the share of variation explained; Uncertainty of a prediction at x₀.

**2. Read and run — [`09_correlation_simple_regression.ipynb`](09_correlation_simple_regression.ipynb).** Covariance & correlation · What $r$ does not tell you · Inference for $r$ · Correlation ≠ causation · The least-squares line · Reading the regression output · $R^2$ · Confidence & prediction bands · Diagnostics & transformations.

**3. Do — exercises** (solutions: [`solutions/09_correlation_simple_regression_solutions.ipynb`](solutions/09_correlation_simple_regression_solutions.ipynb)):

* **9.1** Does advertising spend go with revenue? — *Pearson vs. Spearman* (Marketing)
* **9.2** Do firefighters cause damage? — *Confounding and partial correlation* (Public safety)
* **9.3** What is a square metre worth? — *Fitting and interpreting a regression line* (Real estate)
* **9.4** How much gas will the city need tomorrow? — *Prediction and extrapolation* (Energy utility)
* **9.5** Stopping distance of a car — *Diagnostics and transformation* (Road safety)

**After this week you can** read a scatter plot and say what the correlation coefficient does and does not tell you; explain why correlation is not causation, using the idea of a third variable; explain how the least-squares line is found, and interpret its slope and intercept; say what R² measures; tell the uncertainty of the line from the uncertainty of a single prediction; check a regression with a residual plot.

### Week 10 — Several influences at once

*Many things affect the outcome. How do I separate them, and how do I avoid fooling myself?*

**1. Play — Visual Lab, unit 10 (about 60 minutes).** Labs: What is a bedroom worth?; Shifts and tilts; Two channels that always move together; A model that is too clever; Shrinking coefficients on purpose.
Formulas taken apart: The multiple regression model; What happens when a variable is left out; The variance inflation factor; What ridge and lasso minimise.

**2. Read and run — [`10_multiple_regression.ipynb`](10_multiple_regression.ipynb).** The model · Why coefficients change: omitted-variable bias · Categorical predictors & interactions · Comparing models · Multicollinearity · Influential points & unequal variance · Overfitting & cross-validation · Ridge & lasso.

**3. Do — exercises** (solutions: [`solutions/10_multiple_regression_solutions.ipynb`](solutions/10_multiple_regression_solutions.ipynb)):

* **10.1** What drives house prices? — *Partial effects and omitted-variable bias* (Real-estate valuation)
* **10.2** A pay-gap audit — *Dummy variables, adjustment and interactions* (HR analytics)
* **10.3** Which advertising channel works? — *Multicollinearity* (Marketing-mix modelling)
* **10.4** Modelling medical insurance charges — *Heteroscedasticity, log-transformation and interaction* (Actuarial pricing)
* **10.5** Predicting diabetes progression (real data) — *Overfitting and regularisation* (Medical prognosis)

**After this week you can** read a coefficient of a multiple regression as “holding the other variables fixed”; explain why a coefficient changes, or flips sign, when another variable is added; use yes/no variables and interactions in a regression; recognise when predictors overlap so much that their separate effects cannot be told apart; explain overfitting and how cross-validation exposes it; say what ridge and lasso regression do, and why.

### Week 11 — Yes/no outcomes and counts

*How do I model whether something happens, or how often?*

**1. Play — Visual Lab, unit 11 (about 60 minutes).** Labs: The same step, three scales; Fit an S-curve by hand; Where to draw the line; Does 30 % mean 30 %?; Counts need their exposure.
Formulas taken apart: Probability, odds and log-odds; The logistic regression model; From coefficient to odds ratio; Three numbers from a confusion matrix; The threshold that minimises cost; Poisson regression with exposure.

**2. Read and run — [`11_logistic_regression_glm.ipynb`](11_logistic_regression_glm.ipynb).** Why not a straight line? · Probability, odds, log-odds · The model & maximum likelihood · Interpreting coefficients · From probabilities to decisions · ROC, AUC & precision–recall · Calibration · Poisson regression for counts · The GLM family.

**3. Do — exercises** (solutions: [`solutions/11_logistic_regression_glm_solutions.ipynb`](solutions/11_logistic_regression_glm_solutions.ipynb)):

* **11.1** Who cancels their contract? — *Logistic regression and odds ratios* (Telecom churn)
* **11.2** Whom should the bank lend to? — *Thresholds and costs* (Credit scoring)
* **11.3** A diagnostic model for breast cancer (real data) — *ROC, cross-validation and sensitivity* (Medicine)
* **11.4** Pricing motor insurance — *Poisson regression with exposure* (Actuarial science)

**After this week you can** explain why a straight line is the wrong model for a probability; move between probability, odds and log-odds, and read a coefficient as an odds ratio; turn predicted probabilities into decisions with a threshold chosen from costs; read a confusion matrix, a ROC curve and a calibration plot; model counts with Poisson regression and account for unequal exposure.

### Week 12 — Updating beliefs with data

*How do I combine what I knew before with what the new data say?*

**1. Play — Visual Lab, unit 12 (about 55 minutes).** Labs: Prior times likelihood; How likely is B better, and what if we are wrong?; Who deserves the badge?; A random walk that maps the posterior.
Formulas taken apart: Bayes' theorem for an unknown quantity; Updating a share: add what you saw; The posterior mean is a weighted average.

**2. Read and run — [`12_bayesian_statistics.ipynb`](12_bayesian_statistics.ipynb).** The Bayesian recipe · Sequential updating · Conjugate priors: Beta–Binomial · Summarising a posterior · Bayesian A/B testing · Rates: Gamma–Poisson & prediction · Shrinkage · MCMC from scratch · Bayesian vs. frequentist.

**3. Do — exercises** (solutions: [`solutions/12_bayesian_statistics_solutions.ipynb`](solutions/12_bayesian_statistics_solutions.ipynb)):

* **12.1** Early read-out of a product launch — *Beta–Binomial with an informative prior* (Start-up analytics)
* **12.2** Which subject line goes to the full mailing list? — *Bayesian A/B test* (CRM)
* **12.3** Sizing the on-call team — *Gamma–Poisson and posterior prediction* (IT operations)
* **12.4** Which seller deserves the “top-rated” badge? — *Shrinkage* (Online marketplace)
* **12.5** The Challenger O-ring data (real data) — *MCMC* (Engineering risk)

**After this week you can** explain prior, likelihood and posterior, and how the three fit together; update a belief about a share with new data, by simple addition; read a credible interval and say how it differs from a confidence interval; run a Bayesian A/B test and base a decision on it; explain shrinkage: why small samples should be pulled towards the average; describe what a sampling algorithm (MCMC) does.

### Week 13 — Data over time

*What changes when the data come in order, one day or month after another?*

**1. Play — Visual Lab, unit 13 (about 55 minutes).** Labs: Take a series apart; How much does the past know?; The right window makes the rhythm vanish; Two unrelated series that “move together”; Does the clever method beat the naive one?
Formulas taken apart: Autocorrelation at lag k; Exponential smoothing; Mean absolute error of a forecast.

**2. Read and run — [`13_time_series.ipynb`](13_time_series.ipynb).** Anatomy of a time series · Autocorrelation · Smoothing · Decomposition · Stationarity & spurious regression · ACF & PACF signatures · (S)ARIMA models · Evaluating forecasts.

**3. Do — exercises** (solutions: [`solutions/13_time_series_solutions.ipynb`](solutions/13_time_series_solutions.ipynb)):

* **13.1** What is the real trend in daily orders? — *Smoothing* (E-commerce operations)
* **13.2** Seasonally adjusting overnight stays — *Decomposition* (Tourism board)
* **13.3** Do these two share prices move together? — *Stationarity and spurious regression* (Finance)
* **13.4** Next year's electricity demand — *SARIMA forecasting against a benchmark* (Energy utility)
* **13.5** Is Holt–Winters worth it? — *Rolling-origin evaluation* (Retail demand planning)

**After this week you can** describe a series as trend, seasonal pattern and remainder; explain autocorrelation and why it breaks the methods of earlier weeks; smooth a series, and remove a seasonal pattern from it; recognise a spurious relationship between two trending series; judge a forecast honestly: on unseen data, against a simple benchmark.

### Week 14 — Time until something happens

*How long does it take until an event occurs, when for many we have not seen it yet?*

**1. Play — Visual Lab, unit 14 (about 55 minutes).** Labs: What is known on the day of analysis; Building a survival curve by hand; Is the difference between two curves real?; When one hazard ratio hides the story; From new starts to patients on therapy.
Formulas taken apart: The Kaplan–Meier estimator; The log-rank test: observed against expected; The hazard ratio; How many events a study needs; Cox regression; Restricted mean survival time.

**2. Read and run — [`14_survival_analysis.ipynb`](14_survival_analysis.ipynb).** Durations and censoring · The Kaplan–Meier estimator · Uncertainty, medians and numbers at risk · Comparing groups: the log-rank test · Hazard and hazard ratio · Cox regression · When hazards are not proportional · Planning: events drive precision.

**3. Do — exercises** (solutions: [`solutions/14_survival_analysis_solutions.ipynb`](solutions/14_survival_analysis_solutions.ipynb)):

* **14.1** How long do subscribers stay? — *Kaplan–Meier estimator* (Streaming service)
* **14.2** Do the new bearings last longer? — *Log-rank test* (Reliability engineering)
* **14.3** The 6-MP leukaemia trial (real data) — *Kaplan–Meier, log-rank and hazard ratio* (Clinical trial)
* **14.4** Age and survival after a heart transplant (real data) — *Cox regression* (Transplant medicine)
* **14.5** A treatment whose benefit arrives late — *Non-proportional hazards and restricted mean* (Oncology trial)

**After this week you can** explain what censoring is and why ignoring it gives wrong answers; build a Kaplan–Meier curve by hand and read it: median, share at a time point, numbers at risk; compare two groups with the log-rank test; explain hazard and hazard ratio in plain words, and read a Cox regression; say why the number of events, not of patients, determines the precision; recognise when a single hazard ratio misleads, and use the restricted mean instead.

### Week 15 — Cause and effect

*When may I say that one thing causes another, and how do I estimate by how much?*

**1. Play — Visual Lab, unit 15 (about 60 minutes).** Labs: Who gets the app?; Adjust or not? It depends on the arrows; Weighting until the groups look alike; Before and after, with a comparison group; A threshold as an experiment.
Formulas taken apart: What a simple comparison measures; Adjustment: compare within groups, then average; Inverse probability weights; Difference-in-differences.

**2. Read and run — [`15_causal_inference.ipynb`](15_causal_inference.ipynb).** The road not taken: potential outcomes · Why randomisation works · Causal diagrams: confounder, mediator, collider · Adjustment · Propensity scores and weighting · Difference-in-differences · Regression discontinuity · Assumptions at a glance.

**3. Do — exercises** (solutions: [`solutions/15_causal_inference_solutions.ipynb`](solutions/15_causal_inference_solutions.ipynb)):

* **15.1** Does the loyalty app make customers spend more? — *Confounding and adjustment* (Retail)
* **15.2** The puzzling trade-off among hired applicants — *Collider bias* (HR analytics)
* **15.3** Did the disease-management programme reduce days in hospital? — *Propensity scores and weighting* (Health insurance)
* **15.4** Did the new store layout raise sales? — *Difference-in-differences* (Retail chain)
* **15.5** What is the “top-rated” badge worth? — *Regression discontinuity* (Online marketplace)

**After this week you can** explain a causal effect as a comparison with what would have happened otherwise; say why randomisation allows causal conclusions and why observational data do not by themselves; tell a confounder from a mediator and a collider, and decide which to adjust for; explain propensity scores and weighting, and check balance and overlap; use difference-in-differences and state its key assumption; name what none of these methods can repair: causes that were not recorded.

### Week 16 — Data in groups

*What changes when observations come in clusters: pupils in classes, visits per patient, stores per region?*

**1. Play — Visual Lab, unit 16 (about 55 minutes).** Labs: How much is a clustered sample worth?; Three ways to estimate a group; Everybody on their own line; Two relationships in one data set.
Formulas taken apart: Intraclass correlation; Design effect and effective sample size; The random-intercept model; The estimate for one group; Splitting x into a between part and a within part.

**2. Read and run — [`16_mixed_models.ipynb`](16_mixed_models.ipynb).** Observations that belong together · Intraclass correlation and design effect · The random-intercept model · Partial pooling · Explanatory variables at two levels · Random slopes for repeated measurements · Within and between · Practical notes.

**3. Do — exercises** (solutions: [`solutions/16_mixed_models_solutions.ipynb`](solutions/16_mixed_models_solutions.ipynb)):

* **16.1** How many independent observations are there really? — *Intraclass correlation and design effect* (Education)
* **16.2** Which ward really has the most satisfied patients? — *Random intercepts and shrinkage* (Hospital quality)
* **16.3** Does every patient respond at the same pace? — *Random slopes* (Clinical trial)
* **16.4** Investment of large US firms (real data) — *Mixed model on real panel data* (Corporate finance)
* **16.5** More exercise, higher blood pressure? — *Within and between effects* (Epidemiology)

**After this week you can** recognise grouped and repeated data, and say why they contain less information than they seem to; explain the intraclass correlation and compute a design effect; explain a random-intercept model and its two kinds of variation; explain partial pooling: why estimates for small groups are pulled towards the average; read a model with random slopes for repeated measurements; tell an effect within groups from a difference between groups.

### Week 17 — Many variables at once

*How do I find structure in a table with many columns, when nobody has told me what to look for?*

**1. Play — Visual Lab, unit 17 (about 55 minutes).** Labs: Turn the axis until it catches the most; Thirteen measurements, two components; k-means, one step at a time; A tree of similar stores.
Formulas taken apart: A principal component is a weighted sum; Explained variance; Distance between two cases; What k-means makes small.

**2. Read and run — [`17_multivariate_methods.ipynb`](17_multivariate_methods.ipynb).** Two questions about a wide table · Principal components in two dimensions · Many variables: explained variance and loadings · Standardise first · Distances and k-means · How many clusters, and are they real? · Hierarchical clustering · Practical notes.

**3. Do — exercises** (solutions: [`solutions/17_multivariate_methods_solutions.ipynb`](solutions/17_multivariate_methods_solutions.ipynb)):

* **17.1** One score from two test results — *Principal components in two dimensions* (Education)
* **17.2** What distinguishes the wines? (real data) — *PCA, scree plot and loadings* (Food chemistry)
* **17.3** Customer segments for a retailer — *k-means and the choice of k* (Marketing)
* **17.4** Which stores behave alike? — *Hierarchical clustering* (Retail chain)
* **17.5** How many numbers does a handwritten digit need? (real data) — *PCA as compression* (Image data)

**After this week you can** explain a principal component as a weighted sum that captures as much variation as possible; read explained variance, a scree plot and the weights of a component; say why variables must usually be standardised first; explain how k-means forms clusters, and what it assumes; read a dendrogram and cut it into clusters; judge a cluster solution critically: clusters are always found, whether they exist or not.

### Week 18 — Gaps in the data

*What do the values you do not have do to the answers you get, and what can be done about them?*

**1. Play — Visual Lab, unit 18 (about 60 minutes).** Labs: How fast complete rows disappear; Three reasons for a gap; Five ways to handle the same gaps; Rubin's rules at work; How much worse would the dropouts have to be?
Formulas taken apart: How many rows stay complete; Rubin's rules: the total uncertainty; Fraction of missing information; Delta adjustment.

**2. Read and run — [`18_missing_data.ipynb`](18_missing_data.ipynb).** How much is missing, and where? · Why it is missing: MCAR, MAR, MNAR · Complete-case analysis · Filling in once · Multiple imputation and Rubin's rules · Several incomplete variables: chained equations · Missing not at random: sensitivity analysis · Prediction is different, and a checklist.

**3. Do — exercises** (solutions: [`solutions/18_missing_data_solutions.ipynb`](solutions/18_missing_data_solutions.ipynb)):

* **18.1** How many survey respondents can we actually use? — *Missing-data patterns and weighting* (Market research)
* **18.2** Why did the correlation shrink? — *Single imputation* (Health data)
* **18.3** How large is the market when small pharmacies report less often? — *Multiple imputation and Rubin's rules* (Market data)
* **18.4** Dropouts in a blood-pressure trial — *Last observation carried forward vs multiple imputation* (Clinical trial)
* **18.5** Would the result survive if the dropouts did worse? — *Tipping-point analysis* (Digital health)

**After this week you can** count what is missing, in which pattern, and spot codes that stand for missing values; tell the three mechanisms apart: missing completely at random, at random, and not at random; say when dropping incomplete rows gives the right answer and what it costs; explain why filling in a single value gives false precision or bias; explain multiple imputation and combine its results with Rubin's rules; run a sensitivity analysis with a delta adjustment and read its tipping point; handle gaps in a prediction model, where other rules apply.

### Week 19 — No worse, and all the evidence together

*How do you show that something is the same or no worse, and how do you combine several studies of the same question?*

**1. Play — Visual Lab, unit 19 (about 75 minutes).** Labs: Bioequivalence: does the generic pass?; One interval, several verdicts; Why a sloppy trial helps a non-inferiority claim; The 13 BCG vaccine trials; What I² measures, and what it does not; Distance from the equator explains the BCG trials; The studies that never appeared.
Formulas taken apart: Two one-sided tests for equivalence; Non-inferiority; Inverse-variance pooling (common effect); Heterogeneity: Q and I²; Random effects and the prediction interval; The non-inferiority margin.

*Plan for this week:* A long session, about 1 h 15 min. In the notebook, sections 1 to 3 repeat what the session showed and can be read quickly.

**2. Read and run — [`19_equivalence_meta_analysis.ipynb`](19_equivalence_meta_analysis.ipynb).** "Not significant" is not "the same" · Equivalence: margins and two one-sided tests · One interval, four answers · Non-inferiority · How many observations? · Combining studies: the common-effect meta-analysis · When studies disagree: heterogeneity and random effects · Missing studies: funnel plots and publication bias · Where a non-inferiority margin comes from.

**3. Do — exercises** (solutions: [`solutions/19_equivalence_meta_analysis_solutions.ipynb`](solutions/19_equivalence_meta_analysis_solutions.ipynb)):

* **19.1** Can the cheaper analyser replace the old one? — *Equivalence (TOST) and agreement* (Laboratory)
* **19.2** Is a video consultation as good as a visit? — *Non-inferiority of proportions* (Health services)
* **19.3** One checkout change, eight countries — *Common and random effects* (E-commerce)
* **19.4** Why does the BCG vaccine protect in some places and not in others? (real data) — *Meta-regression* (Public health)
* **19.5** What do 24 published studies of a sales training really show? — *Funnel plot and Egger's test* (Evidence review)

**After this week you can** explain why a non-significant difference is not evidence of no difference; test equivalence with a margin and two one-sided tests, or with a 90 % confidence interval; read one confidence interval against zero and against a margin: better, equivalent, non-inferior, inconclusive; judge a non-inferiority comparison, including why sloppiness favours the claim; combine studies with inverse-variance weights and read a forest plot; measure heterogeneity (Q, I², τ) and use random effects and a prediction interval; recognise publication bias in a funnel plot, and know the limits of Egger's test; explain where a non-inferiority margin comes from.

## Keeping what you learn

* **Predict first.** The notebooks and the Visual Lab both ask you to commit to an answer before you see the result. Do it, even roughly.
* **Keep a list of traps.** Every unit ends with the classic mistakes of its topic; the Visual Lab collects them on one page.
* **Explain one result a week in plain words**, to a colleague or in writing, without formulas. If that works, you have understood it.
* **Use it.** After week 6, try one method a week on data from your own work.
