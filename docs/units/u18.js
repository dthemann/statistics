/* Unit 18 — Missing data (notebook 18_missing_data.ipynb, new in the pull request) */
(function () {
"use strict";
const S = SVLStats, D = S.d, { R, C, B, O, fmt, pct, pval } = SVL, T = String.raw;
const expit = z => 1 / (1 + Math.exp(-z));
const sgn = (v, d = 1) => (v >= 0 ? "+" : "−") + fmt(Math.abs(v), d);
/** intercept a such that the average of expit(a + b·x) equals the target share (bisection) */
const calib = (xs, b, target) => { let lo = -20, hi = 20; for (let it = 0; it < 60; it++) { const mid = (lo + hi) / 2; if (S.mean(xs.map(x => expit(mid + b * x))) < target) lo = mid; else hi = mid; } return (lo + hi) / 2; };

SVL.unit({
  n: 18, part: 5, title: "Gaps in the data", short: "Missing data", nb: "18_missing_data",
  ask: "What do the values you do not have do to the answers you get, and what can be done about them?",
  time: [60, 180, 300],
  goals: [
    "count what is missing, in which pattern, and spot codes that stand for missing values",
    "tell the three mechanisms apart: missing completely at random, at random, and not at random",
    "say when dropping incomplete rows gives the right answer and what it costs",
    "explain why filling in a single value gives false precision or bias",
    "explain multiple imputation and combine its results with Rubin's rules",
    "run a sensitivity analysis with a delta adjustment and read its tipping point",
    "handle gaps in a prediction model, where other rules apply"
  ],
  html: T`
<h2>Count first</h2>
<aside class="plain"><p>Every real data set has gaps: a survey question left blank, a laboratory value never measured, a pharmacy that did not report in March, a patient who did not come to the last visit. And every analysis decides something about them, often without anyone noticing. Most software silently drops every row with a gap. A colleague fills the blanks with the average. Both decisions can change the answer.</p>
<p>Before any method comes counting. For each variable: how much is missing? For the table: how many rows are complete? Two things often surprise. A few per cent missing in each of many columns can leave a large share of rows incomplete. And missing values are not always empty cells: codes such as 999, −1 or 0 often mean “not measured”, and the software then treats them as real numbers.</p></aside>
<div data-formula="u18-complete"></div>
<div data-lab="u18-rows"></div>
<aside class="trap"><p>Find out how “not measured”, “not applicable”, “refused” and “zero” were recorded. They are four different things. A data set that stores all four as 0 cannot be analysed correctly, and a single code 999 among blood values moves their average far more than any real patient could.</p></aside>

<h2>Why it is missing</h2>
<aside class="plain"><p>What matters is not how many values are missing but <b>why</b>. Imagine blood pressure at a 12-month check-up, missing for a third of the patients. There are three kinds of reason.</p></aside>
<div class="table-wrap"><table class="table">
<thead><tr><th>Mechanism</th><th>In plain words</th><th>Example</th></tr></thead>
<tbody>
<tr><td><b>[[MCAR]]</b>: missing completely at random</td><td>The gaps have nothing to do with anything.</td><td>A box of questionnaires was lost in the post.</td></tr>
<tr><td><b>[[MAR]]</b>: missing at random</td><td>The gaps depend on things that <i>were</i> recorded, and beyond that not on the missing value.</td><td>Older patients miss the visit more often, and age is in the data.</td></tr>
<tr><td><b>[[MNAR]]</b>: missing not at random</td><td>The gaps depend on the missing value itself, even among patients who look alike in the data.</td><td>Patients whose blood pressure is high avoid the visit.</td></tr>
</tbody></table></div>
<p>The names are unfortunate. “Missing at random” does not mean harmless; it means random <i>once the recorded variables are taken into account</i>. In the lab below the same 400 patients lose about a third of their values by each mechanism, and because the data are simulated, the lost values can still be shown.</p>
<div data-predict="u18-p1"></div>
<div data-lab="u18-mech"></div>
<aside class="key"><p>The data can show that gaps are <i>not</i> MCAR: if the patients with and without a value differ in recorded variables, the gaps are not pure chance. But the data can never show that the gaps are MAR rather than MNAR, because that would require the very values that are missing. That judgement needs knowledge of how the data came about, or a sensitivity analysis.</p></aside>

<h2>Dropping incomplete rows</h2>
<aside class="plain"><p>The default of almost all software is <b>[[complete-case analysis]]</b>: drop every row with a gap in any variable the analysis uses. It is not always wrong, and it is worth knowing exactly when it works.</p>
<ul>
<li>It always costs <b>precision</b>: fewer rows, wider intervals.</li>
<li>Under MCAR it gives <b>unbiased</b> answers to every question.</li>
<li>For a <b>regression</b> it stays unbiased whenever the gaps depend only on the explanatory variables of that regression, even if they are far from MCAR. Removing many older patients changes how many old patients there are, not the relationship between age and blood pressure among those who remain.</li>
<li>For a <b>mean or a share</b> it is biased whenever the gaps are related to the value, directly (MNAR) or through a recorded variable (MAR).</li>
</ul></aside>
<p>The lab above shows both numbers: the mean of the observed values and the slope of the regression line among them. Switch between the mechanisms and watch which of the two goes wrong.</p>

<h2>Filling in once</h2>
<aside class="plain"><p>The obvious alternative is to fill each gap with one plausible value and analyse the completed table as if nothing had been missing. This is <b>single [[imputation]]</b>, and each common version has a characteristic flaw.</p></aside>
<div class="table-wrap"><table class="table">
<thead><tr><th>Method</th><th>What it does</th><th>What goes wrong</th></tr></thead>
<tbody>
<tr><td>[[Mean imputation]]</td><td>every gap gets the average of the observed values</td><td>the spread shrinks, relationships are diluted, and the mean keeps the bias of the complete cases</td></tr>
<tr><td>Regression imputation</td><td>every gap gets the value predicted from the other variables</td><td>imputed points lie exactly on the line: relationships look too strong, the spread is too small</td></tr>
<tr><td>Prediction plus noise</td><td>the prediction plus a random deviation of realistic size</td><td>the values look right, but invented numbers are analysed as if measured: standard errors are too small</td></tr>
<tr><td>[[Last observation carried forward]]</td><td>a patient who drops out keeps their last measured value</td><td>assumes that nothing would have changed; this is rarely true and can bias in either direction</td></tr>
</tbody></table></div>
<div data-lab="u18-single"></div>

<h2>Multiple imputation</h2>
<aside class="plain"><p>We do not know the missing values, so pretending to know them by filling in one number claims more than we know. <b>[[Multiple imputation]]</b> fills each gap not once but many times, each time with a different plausible value drawn from a model that has learned from the observed rows. This gives, say, 20 complete data sets that agree wherever a value was observed and differ wherever it was missing. Each is analysed in the usual way, and the 20 results are combined.</p>
<p>The combination follows [[Rubin's rules]]. The pooled estimate is simply the average of the 20 estimates. Its uncertainty has two parts: the uncertainty each analysis reports on its own (as if its data were complete), and how much the 20 analyses disagree with each other. The second part exists only because values were missing, and it is exactly what single imputation leaves out.</p></aside>
<div data-formula="u18-rubin"></div>
<div data-lab="u18-mi"></div>
<div data-formula="u18-fmi"></div>
<aside class="trap"><p>The imputation model must contain every variable of the later analysis, <b>including the outcome</b>, and the variables that predict the gaps. Leaving the outcome out of the model that imputes an explanatory variable dilutes the relationship you want to measure. Multiple imputation creates no information. It carries the information that the observed rows contain into the analysis, without throwing away the incomplete ones.</p></aside>
<p>With several incomplete variables, <b>[[chained equations]]</b> fill one variable at a time from all the others and repeat in rounds until the values settle. A popular way to draw the values is <b>[[predictive mean matching]]</b>: borrow the real value of an observed case whose prediction is close. Imputed values are then always values that really occur. The notebook uses the implementation in <code>statsmodels</code>.</p>

<h2>When the gap depends on the missing value</h2>
<aside class="plain"><p>Under MNAR no method can recover the truth from the data alone. What can be done is to ask how different the missing cases would have to be to change the conclusion. The standard tool is the <b>[[delta adjustment]]</b>: impute under MAR, then shift the imputed values by an amount δ and redo the analysis for a range of δ. The δ at which the conclusion flips is the <b>[[tipping point]]</b>. Whether such a δ is plausible is a question for people who know the patients or customers, and the analysis makes that question explicit instead of hiding it.</p></aside>
<div data-formula="u18-delta"></div>
<div data-lab="u18-tip"></div>
<p>Variants of the same idea shift both arms (a grid of two deltas), shift by a percentage, or impute a dropout of the new treatment as if they had been in the control arm. Regulators of clinical trials ask for such analyses because dropout in a trial is rarely MAR.</p>

<h2>Prediction is different</h2>
<aside class="plain"><p>All of the above concerns estimating something that holds in the population: a mean, an effect, a relationship. A prediction model has another goal: good forecasts for new cases, which will have gaps too. Two things change.</p>
<ul>
<li><b>The gap can be information.</b> A laboratory value that was never ordered often means the doctor saw no reason to order it. A <b>[[missing indicator]]</b>, an extra yes/no variable “value missing”, lets the model use that. For estimating relationships this trick gives biased coefficients; for prediction it is often the best simple choice. In the notebook it raises the AUC of a readmission model from 0.62 to 0.68.</li>
<li><b>The same rules must apply at prediction time.</b> Fill values are computed on the training data only and applied unchanged to new cases. Computing them on all data, test cases included, leaks information and flatters the evaluation.</li>
</ul>
<p>The indicator works only as long as the reasons for gaps stay the same. If a new guideline orders the test for everybody, “not ordered” loses its meaning, and the model must be retrained.</p></aside>

<h2>A checklist</h2>
<div class="table-wrap"><table class="table">
<thead><tr><th>Step</th><th>Question</th></tr></thead>
<tbody>
<tr><td>Prevent</td><td>Can the design avoid gaps: fewer questions, reminders, follow-up of dropouts, a reason recorded for every missing value?</td></tr>
<tr><td>Count</td><td>How much is missing per variable, how many rows are complete, which patterns occur, which codes mean “missing”?</td></tr>
<tr><td>Compare</td><td>Do cases with and without a value differ in recorded variables? If yes, the gaps are not MCAR.</td></tr>
<tr><td>Reason</td><td>What could make a value go missing? Is MAR plausible given the recorded variables, or could the value itself matter?</td></tr>
<tr><td>Analyse</td><td>Complete cases if the gaps are few, or depend only on the explanatory variables of a regression; otherwise multiple imputation or weighting, with a rich model.</td></tr>
<tr><td>Stress</td><td>How large would a departure from MAR have to be to change the conclusion?</td></tr>
<tr><td>Report</td><td>Amount missing per variable and group, the method, the variables of the imputation model, the sensitivity analysis.</td></tr>
</tbody></table></div>
<p><b>Weighting</b> is the second valid approach under MAR. The complete cases get weights so that they stand in for the incomplete ones: in a group where half the values are missing, every observed case counts twice. It is the inverse probability weighting of week 15, applied to the probability of being observed. Exercise 18.1 uses its simplest form.</p>
`,
  work: T`<p><b>Gaps in market and patient data.</b> Hardly a data set in commercial or medical work is complete, and the reasons for the gaps are rarely chance.</p>
<ul>
<li><b>Panels with non-reporters.</b> A pharmacy or wholesaler panel in which small outlets report less often over-states the average outlet and, extrapolated, the market. Anything known for every outlet (size, region, wholesaler deliveries) can be used for weighting or imputation; exercise 18.3 shows a market overstated by 9 % and repaired.</li>
<li><b>Registries and real-world data.</b> Laboratory values, disease stage or smoking status are missing more often for some patients than others, and often for reasons linked to their health. Report how much is missing per variable, impute with a rich model, and show a sensitivity analysis before drawing conclusions about effectiveness.</li>
<li><b>Trials with dropouts.</b> Patients who stop treatment because it does not work, or because of side effects, are not a random part of their arm. Last observation carried forward is not a safe default (exercise 18.4). Agree in advance on what exactly is being estimated, the primary imputation approach, and a tipping-point analysis.</li>
<li><b>Surveys.</b> Income, prescribing volumes and similar sensitive questions are skipped by particular groups. Compare those who answered with those who did not, and weight or impute using what is known about everybody.</li>
<li><b>Customer and CRM data for prediction.</b> An empty field (“no e-mail address”, “no last purchase date”) is often informative. In a scoring model, a missing indicator can carry real information, provided that the way the data are recorded does not change.</li>
</ul>`,
  quiz: [
    { q: "In a survey, 30 % skip the income question. Younger respondents skip it far more often, and they earn less. What does the average of the answers do?", options: ["It is correct, because 70 % is a large sample.", "It is too high, because the answers over-represent older, better-off respondents.", "It is too low.", "Nothing can be said."], answer: 1, why: "The gaps depend on age, which is recorded (MAR given age), and age is related to income. The answers over-represent older respondents and therefore higher incomes. Weighting or imputation within age groups repairs this, as long as the gaps depend on nothing else." },
    { q: "Older patients miss the 12-month visit more often. You regress blood pressure on age using only patients who came. Is the slope biased?", options: ["Yes, because the data are not MCAR.", "No: the gaps depend only on age, the explanatory variable, so the relationship among those who came is the same as among all.", "Yes, it is always too flat.", "Only if more than half are missing."], answer: 1, why: "Complete-case regression is unbiased when the gaps depend only on the explanatory variables. The mean blood pressure of those who came is biased (too low), but the slope is not. It would be biased if the gaps depended on blood pressure itself." },
    { q: "Every missing cholesterol value is replaced by the average of the measured ones. What happens to the standard deviation and to the correlation with age?", options: ["Both stay the same.", "Both shrink, and the reported standard error of the mean is too small.", "Both grow.", "The standard deviation grows, the correlation shrinks."], answer: 1, why: "Many identical values reduce the spread, and values that ignore age weaken the relationship with age. The analysis also believes it has all measurements, so its standard errors are too small." },
    { q: "Twenty imputed data sets give means that differ noticeably from one another. What does this spread measure?", options: ["A programming error.", "The uncertainty caused by the missing values, which Rubin's rules add to the uncertainty each analysis reports by itself.", "The bias of the imputation.", "The sampling error of the complete data."], answer: 1, why: "The between-imputation variance B exists only because values are missing. The total variance is the average within-imputation variance plus (1 + 1/m) times B." },
    { q: "A trial's result would lose significance if the treatment arm's dropouts had done 0.5 kg worse than similar patients who stayed. What do you conclude?", options: ["The result is robust.", "The result is fragile: a departure from MAR that small is entirely plausible.", "The tipping point proves the data are MNAR.", "Nothing; tipping points do not matter."], answer: 1, why: "The tipping point says how far the missing values would have to depart from the MAR assumption to change the conclusion. Half a kilogram is well within what one would expect from people who stopped taking part, so the conclusion is fragile." },
    { q: "In a model that predicts hospital readmission, a laboratory value is missing for patients whom the doctor did not test. What is a sensible simple approach?", options: ["Drop those patients.", "Fill the gap with a value computed on the training data and add a yes/no variable “value missing”.", "Fill the gap with the mean of all patients, training and test data together.", "Ignore the laboratory value."], answer: 1, why: "For prediction, the fact that a test was not ordered carries information, and the indicator lets the model use it. The fill value must come from the training data alone. Dropping the patients is impossible at prediction time, since new patients will have gaps too." }
  ],
  traps: [
    "Letting software drop incomplete rows without counting how many go and checking who they are.",
    "Treating codes such as 999, −1 or 0 as measurements.",
    "Calling data “missing at random” because a test found no difference in recorded variables: MAR can never be proven from the data.",
    "Filling gaps with the mean and then reporting spreads, correlations or standard errors.",
    "Analysing a single imputed data set as if all its values had been measured.",
    "Leaving the outcome out of the imputation model.",
    "Using last observation carried forward as a “conservative” default.",
    "Reporting a result based on MAR without a sensitivity analysis when the gaps may depend on the missing values.",
    "Computing fill values on training and test data together in a prediction model."
  ],
  terms: [
    ["missing data", "Values that should have been recorded but were not: a blank answer, a test not done, a visit missed."],
    ["MCAR", "Missing completely at random: the gaps have nothing to do with the missing value or with any other variable."],
    ["MAR", "Missing at random: the gaps depend on recorded variables, but beyond those not on the missing value itself. Cannot be proven from the data."],
    ["MNAR", "Missing not at random: the gaps depend on the missing value itself, even among cases that look alike in the recorded data."],
    ["complete-case analysis", "Analysing only the rows without any gap in the variables used. Also called listwise deletion."],
    ["imputation", "Replacing a missing value by a plausible value computed from the observed data."],
    ["mean imputation", "Replacing every missing value by the average of the observed values. Shrinks spread and relationships."],
    ["multiple imputation", "Filling each gap several times with plausible values drawn from a model, analysing each completed data set and combining the results with Rubin's rules."],
    ["Rubin's rules", "How results from multiply imputed data are combined: the estimate is the average; its variance is the average within-imputation variance plus (1 + 1/m) times the between-imputation variance."],
    ["fraction of missing information", "The share of an estimate's uncertainty that is due to missing values: (1 + 1/m) × between-imputation variance / total variance."],
    ["chained equations", "Imputing several incomplete variables one at a time, each from all the others, and repeating in rounds. Abbreviated MICE."],
    ["predictive mean matching", "Imputing a missing value by the observed value of a case whose predicted value is close, so that imputed values are always realistic."],
    ["last observation carried forward", "Replacing a dropout's later values by their last measured value. Abbreviated LOCF. Assumes that nothing would have changed."],
    ["delta adjustment", "A sensitivity analysis that shifts imputed values by an amount δ to represent a departure from MAR, and repeats the analysis for a range of δ."],
    ["tipping point", "The smallest departure from the MAR assumption (for example the δ of a delta adjustment) at which the conclusion of an analysis changes."],
    ["missing indicator", "An extra yes/no variable that records whether a value was missing; useful in prediction models, misleading for estimating relationships."],
    ["auxiliary variable", "A variable that is not part of the analysis but predicts the missing values or the gaps, and is therefore included in the imputation model."],
    ["dropout", "A participant who leaves a study before its end, so that later measurements are missing."]
  ],
  nbnote: "It counts gaps and patterns in a registry, reproduces the three mechanisms, compares complete cases, single imputation and multiple imputation (written from scratch, then with chained equations in statsmodels), runs a tipping-point analysis and shows the missing indicator in a prediction model.",
  exercises: [
    ["18.1", "Missing-data patterns and weighting", "How many survey respondents can we actually use?", "Market research"],
    ["18.2", "Single imputation", "Why did the correlation shrink?", "Health data"],
    ["18.3", "Multiple imputation and Rubin's rules", "How large is the market when small pharmacies report less often?", "Market data"],
    ["18.4", "Last observation carried forward vs multiple imputation", "Dropouts in a blood-pressure trial", "Clinical trial"],
    ["18.5", "Tipping-point analysis", "Would the result survive if the dropouts did worse?", "Digital health"]
  ]
});

/* ------------------------------------------------------------------ formulas */
SVL.formula("u18-complete", {
  title: "How many rows stay complete",
  tex: T`\p{share}{\text{share complete}} \;=\; \p{p}{(1-p_1)}\,(1-p_2)\cdots\p{k}{(1-p_k)}`,
  say: "the share of complete rows equals one minus the share missing in the first variable, times one minus the share missing in the second, and so on up to the last variable.",
  parts: [
    ["share", T`\text{share complete}`, "share of complete rows", "The rows that have a value in every variable."],
    ["p", T`1-p_1`, "present in variable 1", T`\(p_1\) is the share missing in the first variable, so \(1 - p_1\) is the share present.`],
    ["k", T`1-p_k`, "the last of k variables", "A row is complete only if it is present in every one of the k variables. For gaps that occur independently, the probabilities multiply (week 2)."]
  ],
  example: T`<p>Twelve variables, each with 5 % missing: \(0.95^{12} = 0.54\). Only 54 % of the rows are complete, although no variable misses more than one value in twenty.</p>`,
  why: T`<p>If gaps tend to occur in the same rows (a patient who misses a visit misses every value of that visit), more rows stay complete than the formula says. The formula describes gaps that are scattered independently. It can also be worse: if no two gaps ever fell into the same row, only \(1 - 12 \times 0.05 = 40\,\%\) of the rows would be complete.</p>`
});
SVL.formula("u18-rubin", {
  title: "Rubin's rules: the total uncertainty",
  tex: T`\p{T}{T} \;=\; \p{W}{\bar W} \;+\; \p{f}{\Big(1+\frac{1}{m}\Big)}\,\p{B}{B},\qquad \p{Q}{\bar Q}=\frac1m\sum_{j=1}^{m}\hat Q_j`,
  say: "the total variance T equals the average within-imputation variance W bar, plus one plus one over m, times the between-imputation variance B. The pooled estimate Q bar is the average of the m estimates.",
  parts: [
    ["Q", T`\bar Q`, "pooled estimate", T`The average of the estimates \(\hat Q_1, \dots, \hat Q_m\) from the \(m\) completed data sets: a mean, a share, a regression coefficient.`],
    ["W", T`\bar W`, "within-imputation variance", "The average of the squared standard errors that the m analyses report. The uncertainty there would be if the data were complete."],
    ["B", T`B`, "between-imputation variance", "The variance of the m estimates around their average. It exists only because values were missing."],
    ["f", T`1+1/m`, "correction for finite m", "With a finite number of imputations, B itself is estimated a little imprecisely; the factor accounts for that."],
    ["T", T`T`, "total variance", T`Its square root is the standard error of \(\bar Q\). Confidence intervals use a t distribution whose degrees of freedom grow when \(B\) is small compared with \(\bar W\).`]
  ],
  example: T`<p>Five imputed data sets give means of 129.1, 129.6, 128.8, 129.4 and 129.3, each with a squared standard error of 0.20.</p>
<p>\(\bar Q = 129.24\), \(\bar W = 0.20\), \(B = 0.093\) and \(T = 0.20 + 1.2 \times 0.093 = 0.312\). The standard error is \(\sqrt{0.312} = 0.56\), against the \(\sqrt{0.20} = 0.45\) that a single filled-in data set would claim.</p>`,
  why: T`<p>This is where single imputation goes wrong: it reports only \(\bar W\). The disagreement between imputations is the honest price of not knowing the missing values, and Rubin's rules put it back.</p>`
});
SVL.formula("u18-fmi", {
  title: "Fraction of missing information",
  tex: T`\p{lam}{\lambda} \;=\; \frac{\p{f}{(1+1/m)}\,\p{B}{B}}{\p{T}{T}}`,
  say: "the fraction of missing information lambda equals one plus one over m, times the between-imputation variance, divided by the total variance.",
  parts: [
    ["lam", T`\lambda`, "fraction of missing information", "Between 0 and 1: which share of the estimate's uncertainty is due to the gaps. λ is the Greek letter lambda."],
    ["B", T`B`, "between-imputation variance", "How much the imputed data sets disagree."],
    ["f", T`1+1/m`, "correction for finite m", T`As in Rubin's rules.`],
    ["T", T`T`, "total variance", "Within plus corrected between variance."]
  ],
  example: T`<p>In the example above, \(\lambda = 1.2 \times 0.093 / 0.312 = 0.36\): about a third of the uncertainty is due to the gaps.</p>`,
  why: T`<p>The fraction of missing information is often smaller than the share of missing values, because the imputation model recovers part of what is missing from the recorded variables. It also guides the number of imputations: the larger λ, the more data sets are needed for a stable result; 20 to 50 is common.</p>`
});
SVL.formula("u18-delta", {
  title: "Delta adjustment",
  tex: T`\p{yd}{\tilde y_i^{(\delta)}} \;=\; \p{y}{\tilde y_i^{\,\text{MAR}}} \;+\; \p{d}{\delta}`,
  say: "the imputed value under the shifted assumption equals the value imputed under MAR, plus delta.",
  parts: [
    ["y", T`\tilde y_i^{\,\text{MAR}}`, "imputed under MAR", "A value drawn by multiple imputation for a missing case i, assuming that the case resembles observed cases with the same recorded data."],
    ["d", T`\delta`, "the departure", "How much worse (or better) the missing cases are assumed to be than MAR predicts, in the unit of the outcome. Usually applied to one group, such as the dropouts of the new treatment."],
    ["yd", T`\tilde y_i^{(\delta)}`, "the shifted value", "The value used in the sensitivity analysis. Rubin's rules are applied to the shifted data sets as usual."]
  ],
  example: T`<p>Patients who left a weight-loss programme are imputed as having lost 1.5 kg. With \(\delta = 2\) kg they are assumed to have gained 0.5 kg instead. The analysis is repeated for \(\delta = 0, 0.5, 1, \dots\); the smallest \(\delta\) at which the interval for the effect reaches zero is the tipping point.</p>`,
  why: T`<p>The tipping point turns an untestable assumption into a question that experts can answer: is a departure this large plausible?</p>`
});
SVL.predict("u18-p1", { q: "Older patients miss the 12-month visit more often, and blood pressure rises with age. You use only the patients who came. Which of these comes out wrong?", options: ["Both the average blood pressure and the slope of blood pressure on age.", "Only the average blood pressure; the slope is right.", "Only the slope; the average is right.", "Neither."], answer: 1, why: "The average is too low, because the older patients with higher blood pressure are under-represented. But among those who came, blood pressure rises with age just as among all patients: the gaps depend on age only, the explanatory variable. Choose MAR in the lab and check." });

/* ------------------------------------------------------------------ labs */
SVL.lab("u18-rows", {
  title: "How fast complete rows disappear",
  lead: T`A table of 40 rows. Each variable loses a few values. How many rows have no gap at all?`,
  controls: [R("k", "Number of variables", 1, 20, 1, 8, { sim: true }), R("p", "Share missing in each variable", 0, 30, 1, 5, { sim: true, unit: "%" }), C("tog", "Gaps tend to occur in the same rows", false, { sim: true }), B("again", "New table", { again: true })],
  plots: [{ id: "grid", height: 300, title: "The table: one row per case, one column per variable (orange: missing)" }, { id: "curve", height: 230, title: "Share of complete rows" }],
  stats: [["form", "Complete rows, formula"], ["obs", "Complete rows in this table"], ["cells", "Missing cells"]],
  sim(L) {
    const r = L.rng, k = L.s.k, p = L.s.p / 100, nr = 40;
    const f = S.range(nr, () => (L.s.tog ? (r.u() < 0.2 ? 3 : 0.5) : 1));
    L.data = S.range(nr, i => S.range(k, () => r.u() < Math.min(1, p * f[i])));
  },
  draw(L) {
    const g = L.data, k = L.s.k, p = L.s.p / 100, nr = g.length, P = L.P.grid, Q = L.P.curve;
    P.begin([0, Math.max(k, 6)], [0, nr], { xaxis: false, yaxis: false, grid: false, ml: 8, mr: 8 });
    let miss = 0, comp = 0;
    g.forEach((row, i) => { const full = row.every(m => !m); if (full) comp++; row.forEach((m, j) => { if (m) miss++; P.rect(j + 0.06, nr - i - 0.94, j + 0.94, nr - i - 0.06, { color: m ? "orange" : full ? "blue" : "mute", alpha: m ? 0.95 : full ? 0.35 : 0.35 }); }); });
    P.legend([{ label: "missing", color: "orange", kind: "box" }, { label: "row complete", color: "blue", kind: "box" }, { label: "row with a gap", color: "mute", kind: "box" }]);
    const form = Math.pow(1 - p, k);
    Q.begin([0, 30], [0, 1], { xlabel: "per cent missing in each variable", yfmt: v => fmt(100 * v, 0) + " %" });
    Q.fn(x => Math.pow(1 - x / 100, k), 0, 30, { color: "blue" }); Q.dots([L.s.p], [form], { color: "blue", r: 5 }).dots([L.s.p], [comp / nr], { color: "orange", shape: "diamond", r: 5 });
    Q.legend([{ label: "formula for " + k + " variable" + (k > 1 ? "s" : ""), color: "blue" }, { label: "this table", color: "orange", kind: "diamond" }]);
    L.set("form", pct(form, 0)); L.set("obs", comp + " of " + nr + " (" + pct(comp / nr, 0) + ")"); L.set("cells", miss + " of " + nr * k + " (" + pct(miss / (nr * k), 1) + ")");
    L.say(L.s.tog ? `Here the gaps cluster: a fifth of the rows is six times as prone to gaps as the rest. With the same share of missing cells, more rows stay complete than the formula's ${pct(form, 0)}, because the gaps pile up in the same rows.`
      : `With ${k} variables and ${L.s.p} % missing in each, only ${pct(form, 0)} of the rows can be expected to be complete. A complete-case analysis would throw away ${pct(1 - form, 0)} of the rows, and with them every value they did contain.`);
  },
  read: T`<p>Top: the table, one small square per value. Orange squares are missing. Rows without any gap are blue, rows with at least one gap grey. Bottom: the share of complete rows as the share missing per variable grows; the line is the formula, the diamond this particular table.</p>`,
  tryit: ["Set 12 variables and 5 % missing. How many rows survive?", "Set 1 variable. When does the formula become simply 1 − p?", "Tick “Gaps tend to occur in the same rows”. Why does the diamond move above the line?"],
  shows: T`<p>Small gaps in many variables add up to many incomplete rows. Dropping them all throws away much more information than the gaps themselves, which is the first argument for imputation.</p>`
});

SVL.lab("u18-mech", {
  title: "Three reasons for a gap",
  lead: T`Systolic blood pressure at the 12-month visit for 400 patients. It rises with age by 0.6 mmHg per year. Choose why values go missing: by chance alone, because older patients miss the visit more often (age is recorded), or because patients with high blood pressure stay away. Because the data are simulated, the lost values can still be shown.`,
  controls: [O("mech", "What makes a value go missing", [["mcar", "Chance alone (MCAR)"], ["mar", "Age (MAR)"], ["mnar", "The value itself (MNAR)"]], "mar"), R("share", "Share missing", 10, 60, 5, 30, { unit: "%" }), B("again", "New patients", { again: true })],
  plots: [{ id: "main", height: 320, title: "Blood pressure and age" }, { id: "hist", height: 200, title: "All 400 values: observed and missing" }],
  stats: [["true", "Mean of all 400"], ["obs", "Mean of the observed"], ["slope", "Slope among the observed (true 0.6)"], ["age", "Average age: observed / missing"]],
  sim(L) { const r = L.rng, n = 400; L.data.age = S.range(n, () => S.clamp(r.norm(60, 10), 30, 90)); L.data.bp = L.data.age.map(a => 128 + 0.6 * (a - 60) + r.norm(0, 12)); L.data.u = S.range(n, () => r.u()); },
  draw(L) {
    const { age, bp, u } = L.data, n = age.length, sh = L.s.share / 100, m = L.s.mech;
    let pm;
    if (m === "mcar") pm = age.map(() => sh);
    else if (m === "mar") { const a = calib(age.map(x => x - 60), 0.09, sh); pm = age.map(x => expit(a + 0.09 * (x - 60))); }
    else { const a = calib(bp.map(x => x - 128), 0.085, sh); pm = bp.map(x => expit(a + 0.085 * (x - 128))); }
    const gone = u.map((v, i) => v < pm[i]), io = S.range(n).filter(i => !gone[i]), im = S.range(n).filter(i => gone[i]);
    const all = S.linreg(age, bp), ob = S.linreg(io.map(i => age[i]), io.map(i => bp[i])), mAll = S.mean(bp), mObs = S.mean(io.map(i => bp[i]));
    const P = L.P.main; P.begin([30, 90], [80, 180], { xlabel: "age", ylabel: "mmHg" });
    P.dots(im.map(i => age[i]), im.map(i => bp[i]), { color: "orange", r: 3.2, hollow: true }).dots(io.map(i => age[i]), io.map(i => bp[i]), { color: "blue", r: 3, alpha: 0.6 });
    P.line([30, 90], [all.b0 + all.b1 * 30, all.b0 + all.b1 * 90], { color: "ink2", dash: [5, 4], width: 1.5 }).line([30, 90], [ob.b0 + ob.b1 * 30, ob.b0 + ob.b1 * 90], { color: "blue", width: 2.5 });
    P.legend([{ label: "observed", color: "blue", kind: "dot" }, { label: "missing (known only in a simulation)", color: "orange", kind: "ring" }, { label: "line through the observed", color: "blue" }, { label: "line through all", color: "ink2", kind: "dash" }]);
    const Hh = L.P.hist, edges = S.range(26, j => 80 + 4 * j), cnt = a => S.range(25, j => a.filter(v => v >= edges[j] && v < edges[j + 1]).length);
    const cAll = cnt(bp), cObs = cnt(io.map(i => bp[i])), mids = S.range(25, j => edges[j] + 2);
    Hh.begin([80, 180], [0, Math.max(...cAll) * 1.15], { xlabel: "blood pressure at 12 months, mmHg" });
    Hh.bars(mids, cAll, { w: 4, color: "orange" }).bars(mids, cObs, { w: 4, color: "blue" });
    Hh.vline(mAll, { color: "ink", dash: [5, 4] }).vline(mObs, { color: "blue", dash: false, width: 2 });
    Hh.legend([{ label: "observed", color: "blue", kind: "box" }, { label: "missing", color: "orange", kind: "box" }, { label: "true mean", color: "ink", kind: "dash" }, { label: "observed mean", color: "blue" }]);
    L.set("true", fmt(mAll, 1)); L.set("obs", fmt(mObs, 1) + " (" + sgn(mObs - mAll) + ")"); L.set("slope", fmt(ob.b1, 2) + " (all 400: " + fmt(all.b1, 2) + ")");
    L.set("age", fmt(S.mean(io.map(i => age[i])), 1) + " / " + fmt(S.mean(im.map(i => age[i])), 1));
    L.say(m === "mcar" ? `Chance alone: the missing values are a miniature of all values. The observed mean (${fmt(mObs, 1)}) and the slope (${fmt(ob.b1, 2)}) are both right apart from chance. Only precision is lost.`
      : m === "mar" ? `The older patients are missing more often (average age ${fmt(S.mean(im.map(i => age[i])), 0)} against ${fmt(S.mean(io.map(i => age[i])), 0)}), and they have higher blood pressure. The observed mean is ${fmt(Math.abs(mObs - mAll), 1)} mmHg too low. The slope among the observed (${fmt(ob.b1, 2)}) differs from the slope through all 400 (${fmt(all.b1, 2)}) only by chance: the gaps depend only on age, the explanatory variable.`
      : `The high values themselves are missing. The observed mean is ${fmt(Math.abs(mObs - mAll), 1)} mmHg too low, and the line through the observed is too flat (${fmt(ob.b1, 2)}), because the points that made it steep are gone. Note that the missing patients are older here too (${fmt(S.mean(im.map(i => age[i])), 0)} against ${fmt(S.mean(io.map(i => age[i])), 0)}): from the recorded data alone, MNAR looks like MAR.`);
  },
  read: T`<p>Top: each point is a patient. Blue: the value was observed. Orange rings: the value went missing; a real analysis would not see these. Solid line: the regression line through the observed patients; dashed: through all. Bottom: the 400 values stacked, blue observed below, orange missing on top, with the true mean (dashed) and the mean of the observed (solid).</p>`,
  tryit: ["Start with MAR. Which is wrong: the mean, the slope, or both?", "Switch to MNAR at the same share. What happens to the slope?", "Compare the average age of observed and missing patients under MAR and under MNAR. Could you tell the two apart from the recorded data?", "Set 60 % missing under MCAR. Are the answers biased, or just less precise?"],
  shows: T`<p>The same share of gaps can be harmless or misleading, depending on the reason. A mean is biased by any gaps related to the value; a regression slope only by gaps related to the outcome beyond the explanatory variables. And the recorded data cannot tell MAR from MNAR.</p>`
});

const truthBP = { mean: 128, sd: Math.sqrt(0.36 * 100 + 144), cor: 6 / Math.sqrt(0.36 * 100 + 144) };
function marSample(r, n, share) {
  const age = S.range(n, () => S.clamp(r.norm(60, 10), 30, 90)), bp = age.map(a => 128 + 0.6 * (a - 60) + r.norm(0, 12));
  const a0 = calib(age.map(x => x - 60), 0.09, share), miss = age.map(x => r.u() < expit(a0 + 0.09 * (x - 60)));
  return { age, bp, miss, X: age.map(a => [1, a]) };
}
function fillAll(d, r, m = 20) {
  const io = S.range(d.age.length).filter(i => !d.miss[i]), yo = io.map(i => d.bp[i]), f = S.ols(io.map(i => d.X[i]), yo), sres = f.sigma;
  const pred = d.X.map(x => x[0] * f.b[0] + x[1] * f.b[1]), mo = S.mean(yo);
  const out = {
    cc: yo,
    mean: d.bp.map((v, i) => (d.miss[i] ? mo : v)),
    reg: d.bp.map((v, i) => (d.miss[i] ? pred[i] : v)),
    sto: d.bp.map((v, i) => (d.miss[i] ? pred[i] + r.norm(0, sres) : v)),
    mi: S.range(m, () => S.imputeDraw(d.bp, d.X, d.miss, r))
  };
  return out;
}
const sem = v => S.sd(v) / Math.sqrt(v.length);
const METHODS = [["cc", "Drop incomplete rows"], ["mean", "Fill in the mean"], ["reg", "Fill in the regression prediction"], ["sto", "Prediction plus noise"], ["mi", "Multiple imputation (20 data sets)"]];

SVL.lab("u18-single", {
  title: "Five ways to handle the same gaps",
  lead: T`300 patients, blood pressure missing for about 30 %, more often for older patients (MAR). In the population the mean is 128 mmHg, the standard deviation 13.4 and the correlation with age 0.45. Which method gets which number right?`,
  controls: [O("meth", "How the gaps are handled", METHODS, "mean"), B("again", "New sample", { again: true }), B("cover", "Run 200 repetitions", { primary: true })],
  plots: [{ id: "main", height: 300, title: "Observed and filled-in values" }, { id: "cov", height: 210, title: "How often the 95 % interval contains the true mean (200 repetitions)" }],
  stats: [["mean", "Mean (truth 128)"], ["sd", "Standard deviation (truth 13.4)"], ["cor", "Correlation with age (truth 0.45)"], ["ci", "Reported 95 % interval for the mean"]],
  sim(L) { L.data.d = marSample(L.rng, 300, 0.3); L.data.f = fillAll(L.data.d, L.rng); },
  actions: {
    cover(L) {
      const r = S.rng(L.seed ^ 0x9e3779b9), hits = { cc: 0, mean: 0, reg: 0, sto: 0, mi: 0 }, R2 = 200;
      for (let k = 0; k < R2; k++) {
        const d = marSample(r, 300, 0.3), f = fillAll(d, r);
        ["cc", "mean", "reg", "sto"].forEach(m => { if (Math.abs(S.mean(f[m]) - 128) < 1.96 * sem(f[m])) hits[m]++; });
        const pl = S.rubin(f.mi.map(S.mean), f.mi.map(v => S.variance(v) / v.length)); if (Math.abs(pl.est - 128) < D.t.q(0.975, Math.min(pl.df, 1e6)) * pl.se) hits.mi++;
      }
      L.data.cover = METHODS.map(([m]) => hits[m] / R2);
    }
  },
  draw(L) {
    const d = L.data.d, f = L.data.f, m = L.s.meth, P = L.P.main;
    P.begin([30, 90], [80, 180], { xlabel: "age", ylabel: "mmHg" });
    const io = S.range(d.age.length).filter(i => !d.miss[i]), im = S.range(d.age.length).filter(i => d.miss[i]);
    const shown = m === "cc" ? null : m === "mi" ? f.mi[0] : f[m];
    P.dots(io.map(i => d.age[i]), io.map(i => d.bp[i]), { color: "blue", r: 3, alpha: 0.55 });
    if (shown) P.dots(im.map(i => d.age[i]), im.map(i => shown[i]), { color: "orange", r: 3.2 });
    P.legend([{ label: "observed", color: "blue", kind: "dot" }].concat(shown ? [{ label: m === "mi" ? "filled in (data set 1 of 20)" : "filled in", color: "orange", kind: "dot" }] : []));
    let est, sd, cor, lo, hi;
    if (m === "mi") {
      const pl = S.rubin(f.mi.map(S.mean), f.mi.map(v => S.variance(v) / v.length)), tq = D.t.q(0.975, Math.min(pl.df, 1e6));
      est = pl.est; sd = S.mean(f.mi.map(S.sd)); cor = S.mean(f.mi.map(v => S.cor(d.age, v))); lo = est - tq * pl.se; hi = est + tq * pl.se;
    } else {
      const v = f[m], a = m === "cc" ? io.map(i => d.age[i]) : d.age; est = S.mean(v); sd = S.sd(v); cor = S.cor(a, v); lo = est - 1.96 * sem(v); hi = est + 1.96 * sem(v);
    }
    L.set("mean", fmt(est, 1)); L.set("sd", fmt(sd, 1)); L.set("cor", fmt(cor, 2)); L.set("ci", fmt(lo, 1) + " to " + fmt(hi, 1) + (lo <= 128 && hi >= 128 ? " (contains 128)" : " (misses 128)"));
    const Q = L.P.cov; Q.begin([0, 1], [-0.6, 4.6], { xlabel: "share of intervals containing the true mean", xfmt: v => fmt(100 * v, 0) + " %", yaxis: false, grid: false, xgrid: true, ml: 210 });
    const names = METHODS.map(x => x[1]);
    names.forEach((nm, i) => Q.textPx(8, Q.Y(4 - i), nm, { base: "middle", color: METHODS[i][0] === m ? "ink" : "ink2", size: 12, weight: METHODS[i][0] === m ? 600 : 400 }));
    Q.vline(0.95, { color: "ink", dash: [5, 4] });
    if (L.data.cover) { L.data.cover.forEach((c, i) => { Q.rect(0, 4 - i - 0.32, c, 4 - i + 0.32, { color: c > 0.93 ? "blue" : "orange", alpha: 0.85 }); Q.text(c, 4 - i, " " + fmt(100 * c, 0) + " %", { base: "middle", color: "ink" }); }); }
    else Q.textPx(220, Q.Y(2), "Press “Run 200 repetitions”.", { base: "middle", color: "ink2", size: 13 });
    const msg = { cc: "Dropping incomplete rows keeps the spread and the relationship, but the mean is too low: the older patients with higher blood pressure are under-represented.",
      mean: "Every gap gets the same value: the spread shrinks, the correlation with age is diluted, and the mean keeps the bias of the complete cases. The interval is narrow because the analysis believes it has 300 measurements.",
      reg: "The mean is now right, because each gap is predicted from the patient's age. But the filled-in points sit exactly on a line: the correlation is too strong and the spread too small.",
      sto: "Adding noise to the prediction gets mean, spread and correlation about right. The weakness is invisible in one sample: the interval treats invented values as measured and is too narrow; the repetitions show it.",
      mi: "Twenty data sets, each filled with different plausible values, pooled with Rubin's rules. The numbers are right and the interval is honest: it is wider than the single imputations claim, because it includes the uncertainty about the missing values." };
    L.say(msg[m]);
  },
  read: T`<p>Top: blue points were observed; orange points are the values the chosen method fills in (for multiple imputation, one of the 20 versions). Bottom, after pressing the button: in 200 new samples, how often the method's 95 % interval for the mean contains the true mean of 128. An honest method reaches about 95 % (dashed line).</p>`,
  tryit: ["Go through the five methods and watch the three numbers above the plot. Which method gets the standard deviation wrong? Which the correlation?", "Press “Run 200 repetitions”. Which methods keep the promise of 95 %?", "Why does “Prediction plus noise” fail in the repetitions although it looked right in one sample?"],
  shows: T`<p>Mean imputation distorts almost everything; regression imputation fixes the mean but exaggerates relationships; adding noise fixes the values but not the uncertainty. Only multiple imputation gives both right numbers and honest intervals.</p>`
});

SVL.lab("u18-mi", {
  title: "Rubin's rules at work",
  lead: T`The blood-pressure data again, filled in \(m\) times. Each imputed data set gives a mean with its own confidence interval; Rubin's rules combine them.`,
  controls: [R("m", "Number of imputed data sets m", 2, 40, 1, 10, { sim: true }), R("share", "Share missing", 10, 70, 5, 40, { sim: true, unit: "%" }), B("again", "New imputations", { again: true })],
  plots: [{ id: "main", height: 340, title: "Each imputed data set's mean (with 95 % interval), and the pooled result" }, { id: "parts", height: 150, title: "The pooled variance and its two parts" }],
  stats: [["est", "Pooled mean"], ["w", "Within: average squared SE"], ["b", "Between: variance of the means"], ["t", "Total T and standard error"], ["fmi", "Fraction of missing information"]],
  sim(L) {
    if (!L.data.d || L.data.share !== L.s.share) { L.data.d = marSample(S.rng(4242), 300, L.s.share / 100); L.data.share = L.s.share; }
    const d = L.data.d; L.data.imps = S.range(L.s.m, () => S.imputeDraw(d.bp, d.X, d.miss, L.rng));
  },
  draw(L) {
    const imps = L.data.imps, m = imps.length, est = imps.map(S.mean), u = imps.map(v => S.variance(v) / v.length), pl = S.rubin(est, u), tq = D.t.q(0.975, Math.min(pl.df, 1e6)), trueMean = S.mean(L.data.d.bp);
    const lo = Math.min(...est.map((e, i) => e - 1.96 * Math.sqrt(u[i])), pl.est - tq * pl.se) - 0.5, hi = Math.max(...est.map((e, i) => e + 1.96 * Math.sqrt(u[i])), pl.est + tq * pl.se) + 0.5;
    const P = L.P.main; P.begin([lo, hi], [-1.5, m + 0.5], { xlabel: "mean blood pressure, mmHg", yaxis: false, grid: false, xgrid: true });
    est.forEach((e, i) => P.hbar(m - i, e - 1.96 * Math.sqrt(u[i]), e + 1.96 * Math.sqrt(u[i]), { color: "blue", mid: e, r: 3, width: 1.5, cap: 3 }));
    P.hbar(-0.8, pl.est - tq * pl.se, pl.est + tq * pl.se, { color: "orange", mid: pl.est, r: 5, width: 3.5 });
    P.vline(trueMean, { color: "ink", dash: [5, 4] }).vline(pl.est, { color: "orange", alpha: 0.5, dash: false });
    P.legend([{ label: "one imputed data set", color: "blue" }, { label: "pooled (Rubin's rules)", color: "orange" }, { label: "mean of all 300, known only in a simulation", color: "ink", kind: "dash" }]);
    const Q = L.P.parts, Wv = pl.W, Bv = (1 + 1 / m) * pl.B; Q.begin([0, Math.max(pl.T, 0.0001) * 1.15], [-0.6, 0.6], { xlabel: "variance of the pooled mean", yaxis: false, grid: false, xgrid: true });
    Q.rect(0, -0.3, Wv, 0.3, { color: "blue", alpha: 0.8 }).rect(Wv, -0.3, Wv + Bv, 0.3, { color: "orange", alpha: 0.85 });
    Q.legend([{ label: "within W̄", color: "blue", kind: "box" }, { label: "(1 + 1/m) × between B", color: "orange", kind: "box" }]);
    L.set("est", fmt(pl.est, 2) + " (95 % CI " + fmt(pl.est - tq * pl.se, 1) + " to " + fmt(pl.est + tq * pl.se, 1) + ")");
    L.set("w", fmt(pl.W, 3)); L.set("b", fmt(pl.B, 3)); L.set("t", fmt(pl.T, 3) + " → SE " + fmt(pl.se, 2)); L.set("fmi", fmt(pl.fmi, 2));
    L.say(`The ${m} means differ because the missing values were drawn differently each time. Their variance B is ${fmt(pl.B, 3)}; added to the average within-variance (${fmt(pl.W, 3)}) it gives a standard error of ${fmt(pl.se, 2)} instead of ${fmt(Math.sqrt(pl.W), 2)}. ${pct(pl.fmi, 0)} of the uncertainty is due to the ${L.s.share} % gaps${pl.fmi < L.s.share / 100 ? ", less than the share missing, because age carries part of the missing information" : ""}.`);
  },
  read: T`<p>Top: one row per imputed data set, its mean and the 95 % interval that its own analysis reports. The orange interval at the bottom is the pooled result. Dashed: the mean of all 300 patients, which a real analysis would not know. Bottom: the pooled variance \(T\) split into its two parts.</p>`,
  tryit: ["Set m = 2 and press “New imputations” a few times. How stable is the pooled result? Then set m = 40.", "Raise the share missing to 70 %. What happens to the orange part of the bar, and to the fraction of missing information?", "Why is the pooled interval wider than any single blue interval?"],
  shows: T`<p>The spread between imputed data sets is the price of not knowing the missing values. Rubin's rules add it to the ordinary uncertainty. With more gaps it grows; with more imputations the pooled result becomes more stable, not more certain.</p>`
});

SVL.lab("u18-tip", {
  title: "How much worse would the dropouts have to be?",
  lead: T`A programme to lower blood pressure against usual care, 200 patients per arm. In the control arm 30 % drop out, in the programme arm as many as you set; in both, patients with high starting values leave more often. The analysis imputes the dropouts under MAR, then shifts the programme arm's imputed values by δ.`,
  controls: [R("delta", "δ: programme dropouts have this much higher blood pressure than MAR predicts", 0, 30, 1, 0, { unit: "mmHg" }), R("eff", "True effect of the programme", -10, 0, 1, -6, { sim: true, unit: "mmHg" }), R("drop", "Dropouts in the programme arm", 5, 50, 5, 20, { sim: true, unit: "%" }), B("again", "New trial", { again: true })],
  plots: [{ id: "main", height: 320, title: "Estimated effect of the programme (95 % interval) for each δ" }],
  stats: [["mar", "Effect under MAR (δ = 0)"], ["now", "Effect at the chosen δ"], ["tip", "Tipping point"]],
  sim(L) {
    const r = L.rng, n = 200, arm = S.range(2 * n, i => (i < n ? 0 : 1)), bp0 = arm.map(() => r.norm(152, 12)), y = bp0.map((b, i) => 60 + 0.6 * b + L.s.eff * arm[i] + r.norm(0, 10));
    const c0 = calib(bp0.slice(0, n).map(b => b - 152), 0.05, 0.3), c1 = calib(bp0.slice(n).map(b => b - 152), 0.05, L.s.drop / 100);
    const miss = bp0.map((b, i) => r.u() < expit((arm[i] ? c1 : c0) + 0.05 * (b - 152))), X = bp0.map((b, i) => [1, b, arm[i]]);
    const imps = S.range(20, () => S.imputeDraw(y, X, miss, r)), grid = S.range(31, k => k);
    L.data.curve = grid.map(dl => {
      const e = [], u = []; imps.forEach(v => { const vv = v.map((x, i) => (miss[i] && arm[i] ? x + dl : x)), f = S.ols(X, vv); e.push(f.b[2]); u.push(f.se[2] ** 2); });
      const pl = S.rubin(e, u), tq = D.t.q(0.975, Math.min(pl.df, 1e6)); return { d: dl, est: pl.est, lo: pl.est - tq * pl.se, hi: pl.est + tq * pl.se };
    });
    L.data.drops = [S.mean(miss.slice(0, n).map(Number)), S.mean(miss.slice(n).map(Number))];
  },
  draw(L) {
    const c = L.data.curve, P = L.P.main, cur = c[L.s.delta], tip = c.find(p => p.hi >= 0);
    P.begin([0, 30], [Math.min(-12, ...c.map(p => p.lo)) - 0.5, Math.max(4, ...c.map(p => p.hi)) + 0.5], { xlabel: "δ, mmHg", ylabel: "programme − usual care, mmHg" });
    P.band(c.map(p => p.d), c.map(p => p.lo), c.map(p => p.hi), { color: "blue", alpha: 0.18 }).line(c.map(p => p.d), c.map(p => p.est), { color: "blue" });
    P.hline(0, { color: "ink", dash: false }).hline(L.s.eff, { color: "ink2", dash: [5, 4] });
    if (tip) P.vline(tip.d, { color: "orange", dash: [6, 4] });
    P.vbar(cur.d, cur.lo, cur.hi, { color: "orange", mid: cur.est, r: 5, width: 3 });
    P.legend([{ label: "estimate", color: "blue" }, { label: "95 % interval", color: "blue", kind: "area" }, { label: "true effect", color: "ink2", kind: "dash" }].concat(tip ? [{ label: "tipping point", color: "orange", kind: "dash" }] : []));
    L.set("mar", fmt(c[0].est, 1) + " (" + fmt(c[0].lo, 1) + " to " + fmt(c[0].hi, 1) + ")"); L.set("now", fmt(cur.est, 1) + " (" + fmt(cur.lo, 1) + " to " + fmt(cur.hi, 1) + ")");
    L.set("tip", c[0].hi >= 0 ? "no effect shown even under MAR" : tip ? "δ = " + tip.d + " mmHg" : "beyond 30 mmHg");
    L.say(c[0].hi >= 0 ? "Even under MAR the interval includes zero: there is no conclusion to stress-test. Make the true effect larger or reduce the dropouts."
      : !tip ? `The conclusion survives every δ up to 30 mmHg: the programme's dropouts would have to be implausibly worse off than comparable patients who stayed. A robust result.`
      : `The conclusion holds until δ = ${tip.d} mmHg. ${tip.d <= 5 ? "That is a small departure, well within what one might expect from patients who left: a fragile result." : tip.d <= 12 ? "Whether a difference of that size is plausible is a question for clinicians who know such patients." : "That is more than the typical scatter between comparable patients (10 mmHg): a fairly robust result."} (Dropouts in this trial: ${pct(L.data.drops[0], 0)} usual care, ${pct(L.data.drops[1], 0)} programme.)`);
  },
  read: T`<p>Horizontal axis: δ, how much higher the blood pressure of the programme's dropouts is assumed to be than MAR predicts. Blue line and band: the pooled effect and its 95 % interval for each δ. Orange bar: the chosen δ. Dashed orange line: the tipping point, the first δ at which the interval reaches zero.</p>`,
  tryit: ["With the default settings, where is the tipping point? Is a departure that large plausible?", "Set the true effect to −3 mmHg. What happens to the tipping point?", "Raise the programme's dropouts to 50 %. Why does the line become steeper?"],
  shows: T`<p>The steepness of the line is the share of imputed values in the arm being shifted: the more dropouts, the more the conclusion depends on what is assumed about them. A sensitivity analysis replaces an untestable assumption by a concrete question about plausibility.</p>`
});
})();
