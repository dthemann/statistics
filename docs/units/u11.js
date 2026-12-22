/* Unit 11 — Logistic regression and generalised linear models (notebook 11_logistic_regression_glm.ipynb) */
(function () {
"use strict";
const S = SVLStats, D = S.d, { R, C, B, O, fmt, pct, pval } = SVL, T = String.raw;

SVL.unit({
  n: 11, part: 3, title: "Yes/no outcomes and counts", short: "Logistic regression", nb: "11_logistic_regression_glm",
  ask: "How do I model whether something happens, or how often?",
  time: [60, 180, 300],
  goals: [
    "explain why a straight line is the wrong model for a probability",
    "move between probability, odds and log-odds, and read a coefficient as an odds ratio",
    "turn predicted probabilities into decisions with a threshold chosen from costs",
    "read a confusion matrix, a ROC curve and a calibration plot",
    "model counts with Poisson regression and account for unequal exposure"
  ],
  html: T`
<h2>The idea: regression for outcomes that are not measurements</h2>
<aside class="plain"><p>Will the customer cancel? Will the loan default? Is the tumour malignant? The outcome is yes or no, and what we want from a model is the <b>probability</b> of yes for a given case. A straight line is the wrong tool: sooner or later it predicts probabilities below 0 or above 1. What we need is a curve that flattens out towards 0 on one side and towards 1 on the other, an S-shape. [[Logistic regression]] is the standard way to get one.</p></aside>

<h2>Three ways to say “how likely”</h2>
<aside class="plain"><p>The trick of logistic regression is a change of scale. A probability is stuck between 0 and 1. Its [[odds]], the chance of yes divided by the chance of no, run from 0 to infinity. The logarithm of the odds, the [[log-odds]], runs from minus infinity to plus infinity, with zero meaning fifty-fifty. On that unlimited scale a straight line can do no wrong, so that is where the model draws its line.</p></aside>
<div data-formula="u11-logit"></div>
<div data-lab="u11-odds"></div>

<h2>The model</h2>
<div data-formula="u11-model"></div>
<p>The coefficients are found by [[maximum likelihood]] (week 5): the computer tries S-curves until it finds the one under which the observed pattern of yes and no is most probable. The lab lets you do it by hand.</p>
<div data-lab="u11-fit"></div>

<h2>Reading the coefficients: odds ratios</h2>
<div data-formula="u11-or"></div>
<aside class="trap"><p>An odds ratio is constant along the whole curve; the change in <i>probability</i> is not. The same coefficient moves a probability by many points in the middle of the curve and hardly at all near 0 or 1. So translate the model into predicted probabilities for a few concrete cases whenever you explain it. And remember from week 7 that an odds ratio of 2 does not mean “twice as likely” unless the outcome is rare.</p></aside>

<h2>From probabilities to decisions</h2>
<aside class="plain"><p>A model that says “this applicant defaults with probability 14 %” has not yet decided anything. A decision needs a [[threshold]]: reject everyone above it. Wherever you put it, two kinds of error occur: good customers rejected and bad ones accepted. Moving the threshold trades one for the other. The right position depends on what each error costs, not on the default value of 50 % that software uses.</p></aside>
<div data-formula="u11-metrics"></div>
<div data-predict="u11-p1"></div>
<div data-lab="u11-threshold"></div>
<div data-formula="u11-thr"></div>
<aside class="trap"><p>Accuracy, the share of correct decisions, is misleading when one outcome is rare. If 2 % of transactions are fraud, a “model” that calls everything honest is 98 % accurate and catches no fraud at all.</p></aside>

<h2>Can the probabilities be taken at face value? Calibration</h2>
<aside class="plain"><p>A model can rank cases perfectly from safest to riskiest and still quote wrong probabilities. [[Calibration]] asks: of all the cases to which the model gave 30 %, did about 30 % really turn out to be yes? This matters as soon as you add probabilities up (expected number of defaults, expected patients) or multiply them by money.</p></aside>
<div data-lab="u11-calib"></div>

<h2>Counts: Poisson regression</h2>
<aside class="plain"><p>Claims per policy, tickets per day, new patients per centre: these are counts, never negative, often small. The matching model is [[Poisson regression]]. It draws its straight line on the scale of the <i>logarithm</i> of the expected count, so effects are multiplicative: “young drivers have 2.2 times the claim rate”. If the cases were observed for different lengths of time, that [[exposure]] must go into the model; otherwise short-observed cases look safer than they are.</p></aside>
<div data-formula="u11-pois"></div>
<div data-lab="u11-poisson"></div>
<p>Linear, logistic and Poisson regression are members of one family, the generalised linear models. Each consists of the same three parts: a distribution for the outcome (normal, yes/no, count), a straight-line predictor, and a link that connects the two (none, log-odds, logarithm). Everything from week 10, dummy variables, interactions, confounding, regularisation, carries over unchanged.</p>
`,
  work: T`<p><b>Which patients will stop treatment?</b> A patient-support programme can phone only 200 of 2,000 patients each month. A logistic regression predicts each patient's probability of discontinuing in the next three months from age, time on therapy, missed refills and co-payment.</p>
<ul>
<li><b>Threshold from capacity and cost.</b> With 200 calls available, the “threshold” is simply the 200 highest predicted probabilities. If a call costs €15 and a prevented stop is worth €1,200, calling pays off above a probability of about 1 % if every call succeeds, and above about 12 % if only one call in ten changes the outcome. Either way the threshold is far below 50 %.</li>
<li><b>Calibration matters for the forecast.</b> The sum of the predicted probabilities is the expected number of discontinuations, a direct input for the demand forecast. An over-confident model would distort that sum even if its ranking is perfect.</li>
<li><b>Odds ratios for the medical team.</b> “Each missed refill multiplies the odds of stopping by 1.8” is the natural way to report a coefficient. Add what it means for a typical patient: from 10 % to 17 %.</li>
</ul>
<p><b>Counts per centre.</b> New patients per treatment centre per quarter are counts with very different catchment populations. A Poisson regression with the population as exposure compares centres by <i>rate</i>, not by raw count.</p>`,
  quiz: [
    { q: "A probability of 0.75 corresponds to which odds?", options: ["0.75 to 1", "3 to 1", "1 to 3", "75 to 1"], answer: 1, why: "Odds are the probability of yes divided by the probability of no: 0.75 / 0.25 = 3. Three chances of yes for every one chance of no." },
    { q: "In a churn model the coefficient of “number of support calls” is 0.45. What does that mean?", options: ["Each call raises the churn probability by 45 percentage points.", "Each call multiplies the odds of churning by about 1.57.", "45 % of callers churn.", "Each call lowers churn by 45 %."], answer: 1, why: T`The coefficient is a change in log-odds. Taking the exponential turns it into a factor for the odds: \(e^{0.45} = 1.57\). The change in probability depends on where on the curve the customer starts.` },
    { q: "A missed fraud costs €1,000, a false alarm costs €10. Where should the alarm threshold be, compared with 50 %?", options: ["Much lower: raise the alarm even at small probabilities.", "At 50 %.", "Much higher.", "The costs do not matter."], answer: 0, why: "When missing a case is 100 times as costly as a false alarm, it pays to investigate even cases with a probability of about 1 %. The cost-based threshold is 10 / (10 + 1,000), roughly 0.01." },
    { q: "A model has an AUC of 0.90. What does this number mean?", options: ["90 % of its predictions are correct.", "If you pick one case with the outcome and one without at random, the model gives the first one the higher score 90 % of the time.", "Its probabilities are accurate to within 10 points.", "It finds 90 % of all cases."], answer: 1, why: "AUC measures ranking. It does not depend on any threshold and says nothing about whether the quoted probabilities are right; that is calibration." },
    { q: "Region A reports 30 claims from 1,000 policies in force for a full year. Region B reports 20 claims from 1,000 policies that were in force for six months on average. Which region has the higher claim rate?", options: ["A, because 30 is more than 20.", "B: 20 claims in 500 policy-years is 40 per 1,000 policy-years, against 30 for A.", "They are equal.", "It cannot be said."], answer: 1, why: "Counts must be related to exposure. B's policies were observed only half as long, so its rate per policy-year is 0.040 against A's 0.030. A Poisson regression handles this with an exposure offset." }
  ],
  traps: [
    "Fitting a straight line to a yes/no outcome.",
    "Reading an odds ratio as “times as likely”.",
    "Reporting only odds ratios, without predicted probabilities for concrete cases.",
    "Using the default threshold of 50 % regardless of the costs of the two errors.",
    "Judging a classifier for a rare outcome by its accuracy.",
    "Confusing good ranking (AUC) with accurate probabilities (calibration).",
    "Comparing raw counts from units observed for different lengths of time."
  ],
  terms: [
    ["logistic regression", "A regression model for yes/no outcomes. It predicts the probability of “yes” with an S-shaped curve, by fitting a straight line on the log-odds scale."],
    ["log-odds", "The natural logarithm of the odds. Zero means fifty-fifty, positive values mean more likely than not, negative values less likely. Also called the logit."],
    ["threshold", "The probability above which a case is classified as “yes”. Moving it trades one kind of error for the other."],
    ["confusion matrix", "A two-by-two table that counts the four possible results of a classification: true positives, false positives, false negatives and true negatives."],
    ["specificity", "The share of true “no” cases that are correctly classified as “no”. One minus the false-alarm rate."],
    ["precision", "Among the cases the model flags as “yes”, the share that really are. Also called positive predictive value."],
    ["ROC curve", "A curve showing, for every possible threshold, the share of true cases caught (sensitivity) against the share of non-cases wrongly flagged."],
    ["AUC", "Area under the ROC curve. The probability that the model ranks a randomly chosen “yes” case above a randomly chosen “no” case. 0.5 is guessing, 1 is perfect ranking."],
    ["calibration", "Agreement between predicted probabilities and observed frequencies: among cases given 30 %, about 30 % should have the outcome."],
    ["Poisson regression", "A regression model for counts. It fits a straight line to the logarithm of the expected count, so coefficients act as multiplying factors (rate ratios)."],
    ["exposure", "The amount of opportunity for events to occur: time observed, population served, distance driven. Counts are only comparable relative to their exposure."],
    ["generalised linear model", "A family of regression models (linear, logistic, Poisson and others) that share one structure: a distribution for the outcome, a straight-line predictor, and a link function connecting the two. Short: GLM."]
  ],
  nbnote: "Sections 1 to 9 add the precision–recall curve, cross-validated performance, overdispersion in count data and the general GLM recipe.",
  exercises: [
    ["11.1", "Logistic regression and odds ratios", "Who cancels their contract?", "Telecom churn"],
    ["11.2", "Thresholds and costs", "Whom should the bank lend to?", "Credit scoring"],
    ["11.3", "ROC, cross-validation and sensitivity", "A diagnostic model for breast cancer (real data)", "Medicine"],
    ["11.4", "Poisson regression with exposure", "Pricing motor insurance", "Actuarial science"]
  ]
});

SVL.predict("u11-p1", { q: "A bank loses €5,000 when it lends to someone who defaults and €600 of profit when it turns away someone who would have repaid. Above which predicted probability of default should it reject an application?", options: ["Above 50 %", "Above about 30 %", "Above about 11 %", "Above about 1 %"], answer: 2, why: "Reject when the expected loss from lending, p × 5,000, exceeds the expected loss from rejecting, (1 − p) × 600. The two are equal at p = 600 / 5,600 = 10.7 %. The lab finds the same point by trying every threshold." });

SVL.formula("u11-logit", {
  title: "Probability, odds and log-odds",
  tex: T`\p{odds}{\text{odds}} \;=\; \frac{\p{p}{p}}{\p{q}{1 - p}} \qquad\qquad \p{lo}{\text{log-odds}} \;=\; \p{ln}{\ln}\!\left(\frac{\p{p}{p}}{\p{q}{1 - p}}\right)`,
  say: "the odds equal the probability of yes divided by the probability of no. The log-odds are the natural logarithm of the odds.",
  parts: [
    ["p", "p", "probability of “yes”", "Between 0 and 1."],
    ["q", "1 - p", "probability of “no”", "What is left."],
    ["odds", T`\text{odds}`, "the odds", "How many times as likely “yes” is as “no”. Between 0 and infinity; 1 means fifty-fifty. Bookmakers say “3 to 1”."],
    ["ln", T`\ln`, "natural logarithm", "Stretches the scale so that it has no lower limit either, and makes it symmetric: odds of 4 and odds of 1/4 become +1.39 and −1.39."],
    ["lo", T`\text{log-odds}`, "the log-odds (logit)", "Between minus and plus infinity; 0 means fifty-fifty. The scale on which logistic regression is a straight line."]
  ],
  example: T`<p>\(p = 0.20\): odds \(= 0.20/0.80 = 0.25\) (1 to 4), log-odds \(= \ln 0.25 = -1.39\).</p>
<p>\(p = 0.50\): odds 1, log-odds 0. \(p = 0.80\): odds 4, log-odds \(+1.39\).</p>
<p>Back again: from log-odds \(L\) the probability is \(p = 1/(1 + e^{-L})\). For \(L = -1.39\): \(1/(1 + 4) = 0.20\).</p>`
});
SVL.formula("u11-model", {
  title: "The logistic regression model",
  tex: T`\p{p}{p} \;=\; \frac{1}{1 + \p{e}{e}^{-(\p{b0}{\beta_0} \,+\, \p{b1}{\beta_1}\,\p{x}{x})}} \qquad\Longleftrightarrow\qquad \ln\!\left(\frac{\p{p}{p}}{1-\p{p}{p}}\right) = \p{b0}{\beta_0} + \p{b1}{\beta_1}\,\p{x}{x}`,
  say: "the probability equals one divided by one plus e to the minus of the straight-line part. Equivalently: the log-odds are a straight line in x.",
  parts: [
    ["p", "p", "the predicted probability of “yes”", "For a case with predictor value x."],
    ["e", "e", "the number 2.718…", "The exponential undoes the logarithm in the log-odds and bends the straight line into an S-curve that stays between 0 and 1."],
    ["b0", T`\beta_0`, "the intercept", "The log-odds when x = 0. It slides the S-curve left or right."],
    ["b1", T`\beta_1`, "the coefficient of x", "The change in log-odds per unit of x. It sets how steep the S-curve is; its sign says whether the curve rises or falls."],
    ["x", "x", "the predictor", "With several predictors the straight-line part simply gets more terms."]
  ],
  example: T`<p>Churn model in the spirit of exercise 11.1, for a customer on a monthly contract: log-odds \(= -0.4 - 0.045 \times \text{tenure in months}\).</p>
<p>After 6 months: log-odds \(= -0.4 - 0.27 = -0.67\), so \(p = 1/(1 + e^{0.67}) = 0.34\). After 36 months: log-odds \(= -2.02\), so \(p = 0.12\).</p>`
});
SVL.formula("u11-or", {
  title: "From coefficient to odds ratio",
  tex: T`\p{or}{\mathrm{OR}} \;=\; \p{e}{e}^{\,\p{b}{\beta_1}}`,
  say: "the odds ratio equals e to the power of the coefficient.",
  parts: [
    ["or", T`\mathrm{OR}`, "odds ratio per unit of x", "The factor by which the odds of “yes” are multiplied when x is one unit higher. Above 1: more likely. Below 1: less likely. Exactly 1: no association."],
    ["e", "e", "the exponential", "Adding on the log-odds scale is multiplying on the odds scale."],
    ["b", T`\beta_1`, "the coefficient", "A change in log-odds per unit of x."]
  ],
  example: T`<p>Tenure coefficient −0.045 per month: \(e^{-0.045} = 0.956\). Each extra month multiplies the odds of churning by 0.956, a reduction of 4.4 %. Per year: \(e^{-0.045 \times 12} = e^{-0.54} = 0.58\).</p>
<p>Support-call coefficient +0.45: \(e^{0.45} = 1.57\). Each call multiplies the odds by 1.57.</p>
<p>For the customer above with 6 months of tenure (odds 0.51, probability 34 %), one support call raises the odds to \(0.51 \times 1.57 = 0.80\), a probability of 44 %.</p>`
});
SVL.formula("u11-metrics", {
  title: "Three numbers from a confusion matrix",
  tex: T`\p{sens}{\text{sensitivity}} = \frac{\p{tp}{TP}}{\p{tp}{TP} + \p{fn}{FN}} \qquad \p{spec}{\text{specificity}} = \frac{\p{tn}{TN}}{\p{tn}{TN} + \p{fp}{FP}} \qquad \p{prec}{\text{precision}} = \frac{\p{tp}{TP}}{\p{tp}{TP} + \p{fp}{FP}}`,
  say: "sensitivity: of all true cases, the share that was caught. Specificity: of all non-cases, the share that was left alone. Precision: of all flagged cases, the share that was real.",
  parts: [
    ["tp", "TP", "true positives", "Cases with the outcome that the model flagged. Caught."],
    ["fn", "FN", "false negatives", "Cases with the outcome that the model did not flag. Missed."],
    ["tn", "TN", "true negatives", "Cases without the outcome, correctly not flagged."],
    ["fp", "FP", "false positives", "Cases without the outcome that were flagged anyway. False alarms."],
    ["sens", T`\text{sensitivity}`, "sensitivity (recall)", "How much of what is there do we find?"],
    ["spec", T`\text{specificity}`, "specificity", "How well do we leave the others alone?"],
    ["prec", T`\text{precision}`, "precision", "When the model raises its hand, how often is it right? This one depends on how common the outcome is (week 2)."]
  ],
  example: T`<p>1,000 loan applicants, 120 of whom will default. The model flags 90 of the defaulters (TP = 90, FN = 30) and 176 of the 880 others (FP = 176, TN = 704).</p>
<p>Sensitivity \(= 90/120 = 75\,\%\). Specificity \(= 704/880 = 80\,\%\). Precision \(= 90/266 = 34\,\%\): two thirds of the rejected applicants would have repaid.</p>`
});
SVL.formula("u11-thr", {
  title: "The threshold that minimises cost",
  tex: T`\p{t}{p^{*}} \;=\; \frac{\p{cfp}{C_{\text{false alarm}}}}{\p{cfp}{C_{\text{false alarm}}} + \p{cfn}{C_{\text{miss}}}}`,
  say: "the best threshold equals the cost of a false alarm divided by the sum of the cost of a false alarm and the cost of a miss.",
  parts: [
    ["t", "p^{*}", "the cost-optimal threshold", "Act (reject, investigate, call) when the predicted probability is above it."],
    ["cfp", T`C_{\text{false alarm}}`, "cost of acting needlessly", "What it costs to act on a case that would have been fine."],
    ["cfn", T`C_{\text{miss}}`, "cost of failing to act", "What it costs to let a real case through."]
  ],
  example: T`<p>Lending (exercise 11.2): rejecting a good customer loses €600, accepting a defaulter loses €5,000. \(p^{*} = 600 / (600 + 5{,}000) = 0.107\). Reject when the predicted default probability exceeds 10.7 %.</p>`,
  why: T`<p>At the threshold you are indifferent: the expected cost of not acting, \(p \times C_{\text{miss}}\), equals the expected cost of acting, \((1-p) \times C_{\text{false alarm}}\). Solve for p. The formula assumes the predicted probabilities are well calibrated.</p>`
});
SVL.formula("u11-pois", {
  title: "Poisson regression with exposure",
  tex: T`\p{mu}{\mathbb{E}[\text{count}]} \;=\; \p{t}{\text{exposure}} \times \p{e}{e}^{\,\p{b0}{\beta_0} + \p{b1}{\beta_1}\p{x}{x}} \qquad\Longleftrightarrow\qquad \ln \p{mu}{\mathbb{E}[\text{count}]} = \ln \p{t}{\text{exposure}} + \p{b0}{\beta_0} + \p{b1}{\beta_1}\,\p{x}{x}`,
  say: "the expected count equals the exposure times a rate, and the rate is e to the power of a straight line in x.",
  parts: [
    ["mu", T`\mathbb{E}[\text{count}]`, "the expected count", "The average number of events for a case like this one."],
    ["t", T`\text{exposure}`, "the exposure", "How long, or how much, the case was observed: 0.5 for a policy in force for half a year. Its logarithm enters the model with a fixed coefficient of 1 and is then called an offset."],
    ["e", "e", "the exponential", "Keeps the rate positive and makes effects multiplicative."],
    ["b0", T`\beta_0`, "the intercept", "The log of the rate for the reference group."],
    ["b1", T`\beta_1`, "the coefficient", T`The log of a rate ratio: \(e^{\beta_1}\) is the factor by which the rate is multiplied per unit of x.`],
    ["x", "x", "the predictor", "For example 1 for a young driver, 0 otherwise."]
  ],
  example: T`<p>Motor insurance (exercise 11.4): base rate 0.08 claims per policy-year, so \(\beta_0 = \ln 0.08 = -2.53\). Young drivers have 2.2 times the rate: \(\beta_1 = \ln 2.2 = 0.79\).</p>
<p>A young driver insured for 0.4 years is expected to cause \(0.4 \times 0.08 \times 2.2 = 0.07\) claims; an older driver insured for the full year \(1 \times 0.08 = 0.08\). Per policy the young driver looks no riskier; per year of driving the risk is more than double.</p>`
});

/* ------------------------------------------------------------------ labs */
SVL.lab("u11-odds", {
  title: "The same step, three scales", simulated: false,
  lead: T`Pick a starting probability and an odds ratio. The odds are multiplied by that ratio, which is the same as moving a fixed distance along the log-odds axis. See what that does to the probability.`,
  controls: [R("p", "Starting probability", 0.01, 0.99, 0.01, 0.1, { fmt: v => pct(v, 0) }), R("lor", "Odds ratio applied", -2.1, 2.1, 0.05, 0.69, { fmt: v => "× " + fmt(Math.exp(v), 2) })],
  plots: [{ id: "main", height: 300, label: "S-shaped curve linking log-odds to probability, with a start and an end point" }],
  stats: [["o0", "Odds: before → after"], ["l0", "Log-odds: before → after"], ["p1", "Probability: before → after"], ["dp", "Change in percentage points"], ["rr", "Ratio of the two probabilities"]],
  draw(L) {
    const p = L.s.p, lor = L.s.lor, l0 = S.logit(p), l1 = l0 + lor, p1 = S.expit(l1), P = L.P.main;
    P.begin([-6, 6], [0, 1], { xlabel: "log-odds (0 means fifty-fifty)", ylabel: "probability", yfmt: v => pct(v, 0), xgrid: true });
    P.fn(S.expit, -6, 6, { color: "blue" });
    const a = S.clamp(l0, -6, 6), b = S.clamp(l1, -6, 6);
    P.seg(a, 0, a, p, { color: "ink2", dash: [3, 3] }).seg(b, 0, b, p1, { color: "ink2", dash: [3, 3] }).seg(-6, p, a, p, { color: "ink2", dash: [3, 3] }).seg(-6, p1, b, p1, { color: "ink2", dash: [3, 3] });
    P.seg(a, 0.02, b, 0.02, { color: "orange", width: 4 }).rect(-6, Math.min(p, p1), -5.75, Math.max(p, p1), { color: "orange", alpha: 0.9 });
    P.dots([a], [p], { color: "blue", r: 6 }).dots([b], [p1], { color: "orange", r: 6, shape: "square" });
    P.legend([{ label: "start", color: "blue", kind: "circle" }, { label: "after applying the odds ratio", color: "orange", kind: "square" }, { label: "orange bars: the step on each axis", color: "orange", kind: "rect" }]);
    P.hover(h => ({ x: h.x, pts: [[h.x, S.expit(h.x), "blue"]], title: "log-odds " + fmt(h.x, 2), rows: [["probability", pct(S.expit(h.x)), "blue"], ["odds", SVL.sig(Math.exp(h.x), 3)]] }));
    L.set("o0", SVL.sig(p / (1 - p), 3) + " → " + SVL.sig(p1 / (1 - p1), 3)); L.set("l0", fmt(l0, 2) + " → " + fmt(l1, 2)); L.set("p1", pct(p) + " → " + pct(p1)); L.set("dp", (p1 >= p ? "+" : "−") + fmt(Math.abs(p1 - p) * 100, 1)); L.set("rr", "× " + fmt(p1 / p, 2));
    L.say(`The odds are multiplied by ${fmt(Math.exp(lor), 2)}; on the log-odds axis that is always a step of ${fmt(lor, 2)}, wherever you start. The probability moves from ${pct(p, 0)} to ${pct(p1, 0)}: ${fmt(Math.abs(p1 - p) * 100, 0)} percentage points, or a factor of ${fmt(p1 / p, 2)}. ` + (Math.abs(lor) < 0.01 ? "An odds ratio of 1 changes nothing." : Math.abs(p1 / p - Math.exp(lor)) / Math.exp(lor) < 0.12 ? (Math.max(p, p1) <= 0.15 ? "Because the probabilities are small, that factor is close to the odds ratio." : "In this range the factor and the odds ratio are still fairly close to each other; the larger the probabilities and the step, the further they drift apart.") : `That factor is quite different from the odds ratio of ${fmt(Math.exp(lor), 2)}, because the probabilities are not small.`));
  },
  read: T`<p>Across: the log-odds scale, on which the model is a straight line. Up: the probability. The curve translates between them. The orange bar at the bottom is the step in log-odds; the orange bar at the left edge is the resulting step in probability.</p>`,
  tryit: ["Keep the odds ratio at 2 and slide the starting probability from 1 % to 99 %. Where is the step in probability largest?", "Start at 1 %: the odds ratio of 2 roughly doubles the probability. Start at 60 %: what does it do?", "Which odds ratio takes a probability of 20 % to 50 %?"],
  shows: T`<p>A fixed odds ratio is a fixed step in log-odds but a varying step in probability: large near 50 %, tiny near 0 % or 100 %. For rare outcomes the odds ratio is nearly the ratio of the probabilities; for common ones it is not.</p>`
});

SVL.lab("u11-fit", {
  title: "Fit an S-curve by hand",
  lead: T`300 customers: how long they have been customers, and whether they cancelled (top row) or stayed (bottom row). Set the curve with the two sliders so that it describes the share who cancel at each tenure.`,
  controls: [R("b0", "Intercept: slides the curve sideways", -4, 3, 0.05, -2), R("b1", "Coefficient of tenure: sets the steepness", -0.15, 0.05, 0.005, 0), B("fit", "Fit by maximum likelihood", { primary: true }), C("line", "Also show a straight-line fit", false), B("again", "New customers", { again: true })],
  plots: [{ id: "main", height: 310, label: "Churn outcomes against tenure with an adjustable logistic curve" }],
  stats: [["ll", "Log-likelihood of your curve"], ["best", "Best possible"], ["or", "Odds ratio per 12 months"], ["p6", "Predicted churn at 6 and at 36 months"]],
  sim(L) { const r = L.rng, x = S.range(300, () => S.clamp(r.gamma(2, 12), 1, 72)); L.data = { x, y: x.map(t => r.bern(S.expit(-0.4 - 0.045 * t))) }; L.mle = S.glm(x.map(t => [1, t]), L.data.y, "binomial"); },
  actions: { fit(L) { L.ctl.b0.set(Math.round(S.clamp(L.mle.b[0], -4, 3) * 20) / 20); L.ctl.b1.set(Math.round(S.clamp(L.mle.b[1], -0.15, 0.05) * 200) / 200); } },
  draw(L) {
    const { x, y } = L.data, { b0, b1 } = L.s, P = L.P.main, pr = t => S.expit(b0 + b1 * t), ll = S.sum(x.map((t, i) => (y[i] ? Math.log(pr(t)) : Math.log(1 - pr(t)))));
    P.begin([0, 72], [-0.12, 1.12], { xlabel: "tenure in months", ylabel: "share cancelling", yticks: [0, 0.25, 0.5, 0.75, 1], yfmt: v => pct(v, 0) });
    P.dots(x, y.map((v, i) => (v ? 1.03 : -0.03) + 0.022 * ((i * 7) % 5 - 2)), { color: y.map(v => (v ? "orange" : "blue")), shape: y.map(v => (v ? "square" : "circle")), r: 2.8, alpha: 0.6, ring: false });
    const bins = [[1, 8], [8, 16], [16, 26], [26, 40], [40, 72]]; bins.forEach(([a, b]) => { const idx = S.range(x.length).filter(i => x[i] >= a && x[i] < b); if (idx.length > 8) P.dots([S.mean(idx.map(i => x[i]))], [S.mean(idx.map(i => y[i]))], { color: "ink", shape: "diamond", r: 6 }); });
    if (L.s.line) { const f = S.linreg(x, y); P.line([0, 72], [f.predict(0), f.predict(72)], { color: "ink2", dash: [6, 4], width: 1.8 }); }
    P.fn(pr, 0, 72, { color: "aqua", width: 2.8 });
    P.legend([{ label: "cancelled", color: "orange", kind: "square" }, { label: "stayed", color: "blue", kind: "circle" }, { label: "observed share in five tenure groups", color: "ink", kind: "diamond" }, { label: "your curve", color: "aqua" }].concat(L.s.line ? [{ label: "straight-line fit", color: "ink2", kind: "dash" }] : []));
    L.set("ll", fmt(ll, 1)); L.set("best", fmt(L.mle.ll, 1)); L.set("or", "× " + fmt(Math.exp(12 * b1), 2)); L.set("p6", pct(pr(6), 0) + " and " + pct(pr(36), 0));
    const gap = L.mle.ll - ll;
    L.say((gap < 0.3 ? "Your curve is at the maximum of the likelihood: no other S-curve makes the observed pattern of cancelling and staying more probable. " : `Your curve is ${fmt(gap, 1)} log-likelihood units below the best one. Aim the curve through the black diamonds. `) + (L.s.line ? (S.linreg(x, y).predict(72) < 0 ? "The dashed straight line predicts a negative share for long tenures, which is impossible; the S-curve flattens out instead." : "The dashed straight line falls at the same pace at every tenure and would end below zero a little further out; the S-curve flattens out instead.") : `With your settings, each additional year as a customer multiplies the odds of cancelling by ${fmt(Math.exp(12 * b1), 2)}.`));
  },
  read: T`<p>Each small marker is one customer: placed at their tenure, at the top if they cancelled and at the bottom if they stayed. The black diamonds show the share who cancelled within five tenure groups. The green curve is your model's predicted probability.</p>`,
  tryit: ["Use the sliders to run the curve through the diamonds. Watch the log-likelihood rise towards the best value.", "Press “Fit by maximum likelihood” and compare with your attempt.", "Tick the straight-line fit. At which tenure does it predict a negative probability?"],
  shows: T`<p>Logistic regression chooses the S-curve under which the observed yes/no pattern is most probable. The two coefficients have a geometric meaning: one moves the curve sideways, the other sets its steepness and direction.</p>`
});

SVL.lab("u11-threshold", {
  title: "Where to draw the line",
  lead: T`6,000 loan applicants scored by a model (exercise 11.2). Lending to a defaulter costs €5,000; turning away someone who would have repaid costs €600. Move the threshold: everyone to its right is rejected.`,
  controls: [R("t", "Reject if the predicted default probability is above", 0.01, 0.9, 0.005, 0.5, { fmt: v => pct(v, 1) }), R("q", "How well the model separates the two groups", 0.4, 3, 0.1, 1.5, { sim: true, fmt: v => (v < 0.9 ? "poorly" : v < 1.8 ? "moderately" : "well") }), B("best", "Jump to the cheapest threshold", { primary: true }), B("again", "New applicants", { again: true })],
  plots: [{ id: "dist", height: 200, title: "Predicted default probability of the two groups", span: true }, { id: "roc", height: 250, title: "ROC curve: every possible threshold" }, { id: "cost", height: 250, title: "Total cost per 1,000 applicants" }],
  cols: 2,
  stats: [["sens", "Defaulters caught (sensitivity)"], ["spec", "Good customers accepted (specificity)"], ["prec", "Rejected who would have defaulted (precision)"], ["cost", "Cost per 1,000 applicants"], ["auc", "AUC"]],
  sim(L) {
    const r = L.rng, q = L.s.q, n = 6000, p = [], y = []; for (let i = 0; i < n; i++) { const pp = S.expit(-2.25 - q * q / 6 + q * r.norm()); p.push(pp); y.push(r.bern(pp)); }
    const roc = S.rocPoints(p, y), ts = S.linspace(0.01, 0.9, 179), P1 = S.sum(y);
    L.data = { p, y, roc, ts, cost: ts.map(t => { let fn = 0, fp = 0; for (let i = 0; i < n; i++) { if (p[i] > t) { if (!y[i]) fp++; } else if (y[i]) fn++; } return (fn * 5000 + fp * 600) / n * 1000; }), prev: P1 / n };
  },
  actions: { best(L) { const c = L.data.cost; L.ctl.t.set(L.data.ts[c.indexOf(Math.min(...c))]); } },
  draw(L) {
    const { p, y, roc, ts, cost, prev } = L.data, t = L.s.t, n = p.length; let tp = 0, fp = 0, fn = 0, tn = 0;
    for (let i = 0; i < n; i++) { if (p[i] > t) { if (y[i]) tp++; else fp++; } else if (y[i]) fn++; else tn++; }
    const Dp = L.P.dist, h0 = S.hist(p.filter((_, i) => !y[i]), 0, 1, 50), h1 = S.hist(p.filter((_, i) => y[i]), 0, 1, 50), d0 = h0.counts.map(c => c / (fp + tn) / 0.02), d1 = h1.counts.map(c => c / (tp + fn) / 0.02), mids = S.range(50, i => 0.01 + i * 0.02), top = Math.max(...d0, ...d1) * 1.1;
    Dp.begin([0, 1], [0, top], { yaxis: false, grid: false, xlabel: "predicted probability of default", xfmt: v => pct(v, 0) });
    Dp.rect(t, 0, 1, top, { color: "mute", alpha: 0.22 }).bars(mids, d0, { w: 0.02, color: "blue", alpha: 0.55, radius: 1 }).bars(mids, d1, { w: 0.02, color: "orange", alpha: 0.55, radius: 1 }).vline(t, { label: "rejected →" });
    Dp.legend([{ label: "repaid", color: "blue", kind: "rect" }, { label: "defaulted", color: "orange", kind: "rect" }, { label: "each group scaled to the same area", color: "mute", kind: "rect" }]);
    const Rc = L.P.roc; Rc.begin([0, 1], [0, 1], { xlabel: "good customers rejected (false-alarm rate)", ylabel: "defaulters caught", xfmt: v => pct(v, 0), yfmt: v => pct(v, 0) });
    Rc.line([0, 1], [0, 1], { color: "ink2", width: 1.2, dash: [4, 4] }).line(roc.pts.map(q => q.fpr), roc.pts.map(q => q.tpr), { color: "blue" }).dots([fp / (fp + tn)], [tp / (tp + fn)], { color: "orange", r: 6, shape: "square" });
    Rc.legend([{ label: "the model", color: "blue" }, { label: "your threshold", color: "orange", kind: "square" }, { label: "guessing", color: "ink2", kind: "dash" }]);
    const Cc = L.P.cost, cur = (fn * 5000 + fp * 600) / n * 1000, mn = Math.min(...cost), bt = ts[cost.indexOf(mn)];
    Cc.begin([0, 0.9], [0, Math.max(...cost) * 1.08], { xlabel: "threshold", xfmt: v => pct(v, 0), ylabel: "euros" });
    Cc.line(ts, cost, { color: "blue" }).dots([t], [cur], { color: "orange", r: 6, shape: "square" }).vline(bt, { color: "ink2", label: "cheapest: " + pct(bt, 0) });
    L.set("sens", pct(tp / (tp + fn), 0)); L.set("spec", pct(tn / (tn + fp), 0)); L.set("prec", tp + fp ? pct(tp / (tp + fp), 0) : "–"); L.set("cost", "€" + fmt(cur, 0)); L.set("auc", fmt(roc.auc, 2));
    L.say(`At a threshold of ${pct(t, 1)} the bank rejects ${fmt((tp + fp) / n * 1000, 0)} of every 1,000 applicants. It catches ${pct(tp / (tp + fn), 0)} of the future defaulters and turns away ${pct(fp / (fp + tn), 0)} of the good customers; total cost €${fmt(cur, 0)} per 1,000 applicants. ` + (Math.abs(t - bt) < 0.03 ? "This is about as cheap as it gets, and close to the 10.7 % that the cost formula gives." : t > bt ? `A lower threshold, about ${pct(bt, 0)}, would cost only €${fmt(mn, 0)}: letting a defaulter through is so expensive that it pays to reject many good customers.` : `This threshold is too strict: it rejects so many good customers that the lost profit outweighs the defaults avoided. About ${pct(bt, 0)} would cost €${fmt(mn, 0)}.`));
  },
  read: T`<p>Top: how the model scores applicants who later repaid (blue) and who later defaulted (orange). Bottom left: the ROC curve traces what share of each group is rejected as the threshold slides; the square is your threshold. Bottom right: what each threshold costs.</p>`,
  tryit: ["Start at 50 %, the usual default. How many defaulters does the bank catch?", "Slide the threshold down and watch the square travel along the ROC curve and the cost fall.", "Make the model separate the groups “well”, then “poorly”. How do the ROC curve and the lowest achievable cost change? Does the cheapest threshold move?"],
  shows: T`<p>The model supplies a ranking; the threshold is a business decision. With unequal costs the best threshold can be far from 50 %, and it is determined by the costs, not by the quality of the model. A better model lowers the cost that the best threshold achieves.</p>`
});

SVL.lab("u11-calib", {
  title: "Does 30 % mean 30 %?",
  lead: T`5,000 cases. The model's predicted probabilities are deliberately distorted with the slider, without changing the order of the cases. The chart compares what the model said with what happened.`,
  controls: [R("k", "The model is …", 0.3, 3, 0.05, 2, { sim: false, fmt: v => (v < 0.85 ? "too cautious" : v <= 1.15 ? "well calibrated" : "over-confident") }), B("again", "New cases", { again: true })],
  plots: [{ id: "main", height: 310, label: "Calibration plot: observed frequency against predicted probability in ten groups" }],
  stats: [["auc", "AUC (ranking)"], ["brier", "Brier score (lower is better)"], ["exp", "Events the model expects"], ["act", "Events that occurred"]],
  sim(L) { const r = L.rng, l = S.range(5000, () => -1 + 1.3 * r.norm()); L.data = { l, y: l.map(v => r.bern(S.expit(v))) }; },
  draw(L) {
    const { l, y } = L.data, k = L.s.k, p = l.map(v => S.expit(-1 + k * (v + 1))), P = L.P.main, bx = [], by = [], bn = [];
    for (let b = 0; b < 10; b++) { const idx = S.range(p.length).filter(i => p[i] >= b / 10 && p[i] < (b + 1) / 10 + (b === 9 ? 0.001 : 0)); if (idx.length >= 15) { bx.push(S.mean(idx.map(i => p[i]))); by.push(S.mean(idx.map(i => y[i]))); bn.push(idx.length); } }
    P.begin([0, 1], [0, 1], { xlabel: "what the model said: predicted probability", ylabel: "what happened: observed share", xfmt: v => pct(v, 0), yfmt: v => pct(v, 0), xgrid: true });
    P.line([0, 1], [0, 1], { color: "ink2", width: 1.4, dash: [5, 4] }).line(bx, by, { color: "blue" }).dots(bx, by, { color: "blue", r: bn.map(n => 3 + Math.sqrt(n) / 9) });
    P.legend([{ label: "ten groups of cases with similar predictions (larger dot: more cases)", color: "blue", kind: "dot" }, { label: "perfect calibration", color: "ink2", kind: "dash" }]);
    P.hover(h => { let b = 0; bx.forEach((v, i) => { if (Math.abs(v - h.x) < Math.abs(bx[b] - h.x)) b = i; }); return { x: bx[b], pts: [[bx[b], by[b], "blue"]], title: fmt(bn[b], 0) + " cases", rows: [["model said", pct(bx[b]), "blue"], ["happened", pct(by[b])]] }; });
    const auc = S.rocPoints(p, y).auc, brier = S.mean(p.map((v, i) => (v - y[i]) ** 2));
    L.set("auc", fmt(auc, 3)); L.set("brier", fmt(brier, 4)); L.set("exp", fmt(S.sum(p), 0)); L.set("act", fmt(S.sum(y), 0));
    L.say(k > 1.15 ? `The model is over-confident: its probabilities are pushed towards 0 and 1. Cases it rates above 90 % happen only about ${bx.length ? pct(by[by.length - 1], 0) : "–"} of the time. The dots lie below the diagonal on the right and above it on the left. The ranking, and therefore the AUC of ${fmt(auc, 2)}, is exactly what it would be for a well-calibrated model.` : k < 0.85 ? "The model is too cautious: its probabilities huddle around the middle. Cases it rates as fairly likely almost always happen, cases it rates as fairly unlikely almost never. The AUC has not changed." : "The dots lie on the diagonal: among the cases given 30 %, about 30 % had the event. Probabilities like these can be added up into a forecast or multiplied by a cost.");
  },
  read: T`<p>Cases are sorted into ten groups by the model's predicted probability. For each group: across, the average prediction; up, the share that really had the event. On the dashed diagonal, prediction and reality agree.</p>`,
  tryit: ["Slide from “too cautious” to “over-confident” and watch the AUC. Then watch the Brier score.", "At which setting do “events the model expects” and “events that occurred” agree best?", "An over-confident model is used with the cost-based threshold of the previous lab. What could go wrong?"],
  shows: T`<p>Ranking and calibration are separate qualities. AUC cannot see miscalibration at all. Whenever predicted probabilities are used as numbers, not merely for sorting, check a plot like this one.</p>`
});

SVL.lab("u11-poisson", {
  title: "Counts need their exposure",
  lead: T`8,000 motor policies in four age groups (exercise 11.4). Young drivers truly have 2.2 times the claim rate of the reference group. But most of their policies are new and have been in force for only a few months.`,
  controls: [O("off", "The model compares", [["no", "claims per policy"], ["yes", "claims per policy-year (exposure offset)"]], "no", { seg: true }), B("again", "New portfolio", { again: true })],
  plots: [{ id: "main", height: 290, label: "Estimated claim-rate ratios by age group compared with the true ratios" }],
  stats: [["y", "Young drivers: estimated ratio"], ["ex", "Average time in force, young / others"], ["raw", "Claims per 100 policies, young / reference"]],
  sim(L) {
    const r = L.rng, pg = [0.35, 0.12, 0.40, 0.13], rate = [1, 2.2, 0.8, 1.3], g = [], ex = [], y = [];
    for (let i = 0; i < 8000; i++) { const k = r.categorical(pg), e = k === 1 ? r.unif(0.1, 0.6) : r.unif(0.3, 1); g.push(k); ex.push(e); y.push(r.pois(0.08 * rate[k] * e)); }
    const X = g.map(k => [1, k === 1 ? 1 : 0, k === 2 ? 1 : 0, k === 3 ? 1 : 0]);
    L.data = { g, ex, y, no: S.glm(X, y, "poisson"), yes: S.glm(X, y, "poisson", ex.map(Math.log)), rate };
  },
  draw(L) {
    const d = L.data, m = d[L.s.off], P = L.P.main, names = ["26–40 (reference)", "18–25", "41–65", "66+"];
    P.begin([-0.6, 3.6], [0, 3.2], { xticks: [0, 1, 2, 3], xnames: names, ylabel: "claim rate relative to the reference group" });
    P.hline(1, { dash: false, color: "ink2" });
    for (let k = 1; k < 4; k++) { const b = m.b[k], se = m.se[k]; P.vbar(k, Math.exp(b - 1.96 * se), Math.exp(b + 1.96 * se), { color: "blue", width: 2.5, mid: Math.exp(b), r: 6 }); }
    P.dots([0], [1], { color: "blue", r: 6 }).dots([0, 1, 2, 3], d.rate, { color: "orange", shape: "diamond", r: 6 });
    P.legend([{ label: "estimated ratio with 95 % interval", color: "blue", kind: "circle" }, { label: "true ratio", color: "orange", kind: "diamond" }]);
    const idx = k => S.range(d.g.length).filter(i => d.g[i] === k), yi = idx(1), ri = idx(0), oth = S.range(d.g.length).filter(i => d.g[i] !== 1);
    L.set("y", "× " + fmt(Math.exp(m.b[1]), 2) + " (truth × 2.2)"); L.set("ex", fmt(S.mean(yi.map(i => d.ex[i])), 2) + " / " + fmt(S.mean(oth.map(i => d.ex[i])), 2) + " years"); L.set("raw", fmt(100 * S.mean(yi.map(i => d.y[i])), 1) + " / " + fmt(100 * S.mean(ri.map(i => d.y[i])), 1));
    L.say(L.s.off === "no" ? `Counting claims per policy, young drivers look only ${fmt(Math.exp(m.b[1]), 1)} times as risky as the reference group. Their policies have been in force for ${fmt(S.mean(yi.map(i => d.ex[i])), 2)} years on average, against ${fmt(S.mean(oth.map(i => d.ex[i])), 2)} for the others: they simply had less time to cause claims. A premium based on this would be far too low.` : `With the time in force entered as exposure, the model compares claims per policy-year and recovers the true factor: ${fmt(Math.exp(m.b[1]), 2)} for young drivers` + (Math.abs(m.b[1] - Math.log(2.2)) <= 1.96 * m.se[1] ? ", with an interval that contains 2.2." : ". (In this portfolio the 95 % interval happens to miss the true 2.2; that occurs in one portfolio out of twenty.)"));
  },
  read: T`<p>One column per age group. The dot is the estimated claim rate relative to drivers aged 26 to 40, the bar its 95 % interval, the diamond the truth built into the simulation.</p>`,
  tryit: ["Compare the two settings for the 18–25 group. By how much does ignoring exposure understate their risk?", "Why are the other age groups hardly affected?", "The intervals for young and old drivers are wider than for the 41–65 group. Why?"],
  shows: T`<p>A count is only meaningful relative to the opportunity for events. Poisson regression builds that in through the exposure offset, and its coefficients, once exponentiated, are rate ratios.</p>`
});
})();
