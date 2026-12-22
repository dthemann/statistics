/* Unit 5 — Estimation, maximum likelihood and confidence intervals (notebook 05_estimation_confidence_intervals.ipynb) */
(function () {
"use strict";
const S = SVLStats, D = S.d, { R, C, B, O, fmt, pct } = SVL, T = String.raw;

SVL.unit({
  n: 5, part: 2, title: "Estimates and their uncertainty", short: "Estimates and intervals", nb: "05_estimation_confidence_intervals",
  ask: "My sample says 40. How far from 40 might the truth be?",
  time: [60, 180, 300],
  goals: [
    "judge a method of estimating by its bias and its scatter",
    "explain maximum likelihood as “the setting that makes my data least surprising”",
    "build a confidence interval for a mean and say correctly what “95 % confidence” means",
    "choose a sound interval for a share, also when the count is small or zero",
    "use the bootstrap when no formula exists"
  ],
  html: T`
<h2>The idea: a guess, and an honest margin</h2>
<aside class="plain"><p>From a sample you compute one number, say an average basket of €40. That number is your best guess for the truth; it is called a point [[estimate]]. But week 4 showed that a different sample would have given a different number. So an estimate without a statement of its uncertainty is half an answer. This unit is about the other half.</p></aside>
<p>Two words are easy to mix up. An [[estimator]] is a recipe: “take the average of the sample”. An estimate is the number the recipe produced this time. We judge the recipe, by asking how it behaves across all the samples we might have drawn.</p>

<h2>What makes a recipe good?</h2>
<aside class="plain"><p>Think of an archer. She can be off in two ways. Her arrows can cluster tightly but beside the bullseye: that is [[bias]], a systematic error. Or they can be centred on the bullseye but scattered widely: that is variance, random error. A good estimator has little of both.</p></aside>
<p>A famous case: in the Second World War the Allies estimated how many tanks Germany had built from the serial numbers on captured tanks. Three different recipes are possible. The lab runs each of them on thousands of imaginary captures.</p>
<div data-lab="u05-tanks"></div>
<div data-formula="u05-mse"></div>
<p>The same thinking explains a detail that puzzles everyone at first: why the variance formula divides by \(n-1\) and not by \(n\).</p>
<div data-lab="u05-nminus1"></div>

<h2>Maximum likelihood: which setting makes my data least surprising?</h2>
<aside class="plain"><p>Suppose you believe your data follow some distribution with an adjustable dial, for example customer lifetimes that follow an exponential distribution with an unknown average. For every position of the dial you can ask: “if this were the truth, how probable would the data I actually saw be?” That probability, viewed as a function of the dial, is the [[likelihood]]. [[Maximum likelihood]] turns the dial to where the likelihood is highest.</p></aside>
<p>Its great strength is that it can use partial information. A streaming service wants to know how long customers stay. Many are still subscribed: for them we only know that their lifetime is <i>at least</i> as long as their time so far. Such observations are called [[censored]]. Throwing them away, or treating them as if they had just left, gives a badly wrong answer.</p>
<div data-lab="u05-mle"></div>
<div data-formula="u05-mle"></div>

<h2>The confidence interval</h2>
<aside class="plain"><p>Instead of a single guess, give a range: “the average basket is between €34 and €46”. The range is built by a procedure with a guarantee: if you repeated the whole study many times, the range would contain the true value in 95 of 100 studies. Think of a fisherman throwing a net at a fish that does not move. The fish is the truth; each study throws one net; 95 % of the nets catch it.</p></aside>
<div data-formula="u05-ci"></div>
<div data-predict="u05-p1"></div>
<div data-lab="u05-ci"></div>
<aside class="trap"><p>Three misreadings to avoid. A 95 % confidence interval does <b>not</b> mean “95 % of the data lie in this range” (that would be about individual values). It does not mean “there is a 95 % probability that the truth is in <i>this</i> interval” (the truth is fixed; this interval either contains it or not). And it does not cover errors from a biased sample. The 95 % describes the long-run success rate of the method.</p></aside>

<h2>Intervals for a share</h2>
<p>For a share, such as “412 of 500 customers are satisfied”, the textbook interval uses the same pattern: estimate plus or minus two standard errors.</p>
<div data-formula="u05-wald"></div>
<p>This simple interval, named after Abraham Wald, breaks down when the count is small or the share is near 0 % or 100 %. With zero defects in 60 parts it gives the absurd interval “0 % to 0 %”. A better recipe, the [[Wilson interval]], behaves much as if two successes and two failures had been added to the data before computing, which pulls the interval gently towards the middle and keeps it sensible.</p>
<div data-lab="u05-wilson"></div>
<div data-formula="u05-rule3"></div>

<h2>The bootstrap: when there is no formula</h2>
<aside class="plain"><p>What is the margin of error of a median, a ratio, or a percentage lift in revenue per visitor? Often no neat formula exists. The [[bootstrap]] is a trick that needs none. Your sample is the best picture of the population you have, so treat it as the population: draw a new sample of the same size from it (with replacement, so some values appear twice and some not at all), compute the statistic, and repeat a few thousand times. The spread of those results shows how much your statistic wobbles.</p></aside>
<div data-lab="u05-boot"></div>
<aside class="trap"><p>The bootstrap estimates random error. It cannot repair a biased sample, and it needs care with very small samples and with data that are not independent, such as time series.</p></aside>

<h2>Interval for the average, or for one new case?</h2>
<p>A confidence interval is about a parameter, such as the average basket of all customers. If you want a range for <i>one new basket</i>, you need a [[prediction interval]], which is far wider, because single values scatter much more than averages do. In the basket example the confidence interval for the mean is €34 to €46, while 95 % of single baskets lie between roughly €5 and €110. Week 9 returns to this difference.</p>
`,
  work: T`<p><b>Market share in a small territory.</b> In one sales territory, 12 of 40 new patients last quarter were started on your product. The dashboard shows “30 %”. A neighbouring territory shows 22 % on 300 new patients.</p>
<ul>
<li>The Wilson interval for 12 of 40 runs from 18 % to 45 %. For 66 of 300 it runs from 18 % to 27 %. The two territories cannot be told apart; the 30 % is mostly noise.</li>
<li>Any ranking or incentive built on raw shares of small territories rewards luck. Show the interval next to the number, or pool several quarters.</li>
<li>Time on treatment is a censored quantity, exactly like the subscriber lifetimes in the lab: many patients are still on therapy when the data are cut. Averaging only the completed treatments underestimates persistence badly. Week 14 builds the proper tool.</li>
</ul>`,
  quiz: [
    { q: "A report states: “The mean waiting time is 12 minutes (95 % confidence interval 10 to 14)”. What does this say?", options: ["95 % of patients wait between 10 and 14 minutes.", "The method used produces intervals that contain the true mean in 95 % of studies; this one runs from 10 to 14.", "There is a 5 % chance the mean is exactly 12.", "The sample mean will be between 10 and 14 next time with 95 % certainty."], answer: 1, why: "The 95 % is a property of the procedure across repeated studies. It is a statement about the mean, not about individual waiting times, which scatter much more widely." },
    { q: "A measuring method always reads 2 units too high, but with very little scatter. In the archer picture, it has …", options: ["no bias and high variance", "bias and low variance", "no bias and low variance", "bias and high variance"], answer: 1, why: "A systematic shift in one direction is bias; tight clustering is low variance. Taking more measurements would shrink the scatter further but never remove the 2 units." },
    { q: "You inspect 100 parts from a new supplier and find no defect. What can you say about the defect rate?", options: ["It is 0 %.", "With 95 % confidence it is below about 3 %.", "With 95 % confidence it is below 0.1 %.", "Nothing at all."], answer: 1, why: "The rule of three: after n trials without an event, the 95 % upper bound for the rate is about 3/n, here 3 %. Zero observed defects is compatible with a true rate of up to about 3 %." },
    { q: "A subscription service averages the lifetimes of only those customers who have already cancelled. Why is that average too low?", options: ["Because cancelled customers lie about their dates.", "Because long-staying customers are mostly still active and therefore missing from the average.", "Because averages are always too low.", "It is not too low."], answer: 1, why: "Customers with long lifetimes have, for the most part, not cancelled yet, so they are left out. The cancelled group over-represents short lifetimes. Using the still-active customers as “at least this long” corrects this." },
    { q: "How does the bootstrap estimate the uncertainty of a statistic?", options: ["By collecting new data from the population.", "By assuming the data are normal.", "By repeatedly drawing samples, with replacement, from the sample itself and recomputing the statistic each time.", "By removing outliers."], answer: 2, why: "The sample stands in for the population. Resampling from it imitates the process of drawing new samples, and the spread of the recomputed statistic approximates its standard error." }
  ],
  traps: [
    "Reading a 95 % confidence interval as “95 % of the data”.",
    "Reading it as “the truth is in this interval with 95 % probability”.",
    "Using the simple (Wald) interval for small counts or shares near 0 % or 100 %.",
    "Concluding “the rate is zero” from zero observed events.",
    "Averaging only completed durations when many cases are still running (censoring).",
    "Quoting a confidence interval when the question was about a single future case."
  ],
  terms: [
    ["estimate", "The number computed from a sample as a guess for an unknown quantity of the population."],
    ["estimator", "The rule or recipe that turns a sample into an estimate, such as “take the average”."],
    ["bias", "A systematic error: the amount by which an estimator is off on average. It does not shrink when the sample grows."],
    ["mean squared error", "The average squared distance between an estimator and the truth. It equals bias squared plus variance and so combines both kinds of error. Short: MSE."],
    ["likelihood", "How probable the observed data would be under a particular setting of a model's unknown values. Viewed as a function of that setting."],
    ["maximum likelihood", "A general way of estimating: choose the setting of the model under which the observed data are most probable."],
    ["censored", "Only partly observed: we know a duration is at least (or at most) some value, but not its exact value. Typical for customers or patients who are still active when the data are collected."],
    ["confidence interval", "A range computed from a sample by a procedure that, across repeated studies, contains the true value in a stated share of cases, usually 95 %."],
    ["confidence level", "The long-run share of confidence intervals that contain the true value, such as 95 %."],
    ["Wilson interval", "A confidence interval for a share that stays reliable for small samples and for shares near 0 % or 100 %."],
    ["bootstrap", "Estimating the uncertainty of a statistic by repeatedly resampling from the data, with replacement, and recomputing the statistic."],
    ["prediction interval", "A range that is expected to contain one future observation. It is much wider than a confidence interval for the mean."]
  ],
  nbnote: "Sections 1 to 8 add efficiency and robustness of estimators, numerical maximum likelihood, and intervals for differences between groups.",
  exercises: [
    ["5.1", "Bias, variance, MSE", "The German tank problem", "Intelligence / competitive analysis"],
    ["5.2", "Maximum likelihood", "How long do subscribers stay?", "Subscription business"],
    ["5.3", "CI for a mean and sample-size planning", "What is the average basket value?", "Retail controlling"],
    ["5.4", "CI for a proportion", "Satisfaction rates and “zero defects”", "Quality management"],
    ["5.5", "Bootstrap", "Did the new recommendation engine lift revenue per visitor?", "E-commerce A/B test"]
  ]
});

SVL.predict("u05-p1", { q: "A hundred research teams each draw their own random sample and each compute a 95 % confidence interval for the same true value. About how many of the hundred intervals will miss the truth?", options: ["None, if they calculate correctly", "About 5", "About 50", "It depends on the sample size"], answer: 1, why: "By construction, about 5 of 100. Larger samples make the intervals narrower, but the miss rate stays 5 %. The lab below draws the hundred intervals." });

SVL.formula("u05-mse", {
  title: "Two kinds of error in one number",
  tex: T`\p{mse}{\mathrm{MSE}} \;=\; \p{bias}{\text{bias}}^{2} \;+\; \p{var}{\text{variance}}`,
  say: "the mean squared error equals the bias squared plus the variance.",
  parts: [
    ["mse", T`\mathrm{MSE}`, "mean squared error", "The average of (estimate − truth)² over many repetitions. Its square root, the RMSE, is the typical size of the error in the original unit."],
    ["bias", T`\text{bias}`, "systematic error", "How far the estimator is off on average: its long-run mean minus the truth. It is squared so that it is on the same footing as the variance."],
    ["var", T`\text{variance}`, "random error", "How much the estimator scatters around its own long-run mean, as a variance (standard deviation squared)."]
  ],
  example: T`<p>Tank problem with 1,380 tanks and 12 captured serial numbers. “Twice the average”: bias 0, standard deviation 229, so MSE = 0 + 229² and the typical error is 229 tanks. “Largest number seen”: bias −105, standard deviation 98, so the typical error is \(\sqrt{105^2 + 98^2} = 144\). “Largest plus one average gap”: bias 0, standard deviation 106, typical error 106.</p>
<p>The biased recipe beats the first unbiased one, and the third beats both. Being right on average is not enough; being close is what counts.</p>`
});
SVL.formula("u05-mle", {
  title: "Maximum-likelihood estimate of an average lifetime with censoring",
  tex: T`\p{th}{\hat{\theta}} \;=\; \frac{\p{tot}{\displaystyle\sum_{\text{all customers}} t_i}}{\p{d}{d}}`,
  say: "the estimated average lifetime equals the total time observed over all customers, divided by the number of cancellations.",
  parts: [
    ["th", T`\hat{\theta}`, "the estimated average lifetime (“theta hat”)", "θ is the true average lifetime; the hat marks our estimate of it."],
    ["tot", T`\sum t_i`, "total observed time", "Add up the observed months of <i>every</i> customer: the full lifetime of those who left, and the time so far of those still active."],
    ["d", "d", "number of cancellations", "Only customers who actually left count here. Still-active customers add time on top but no event below, which is exactly how they push the estimate up."]
  ],
  example: T`<p>Exercise 5.2: 800 customers, 361 have cancelled, 439 are still active. Total observed time: 5,262 months.</p>
<p>\(\hat{\theta} = 5{,}262 / 361 = 14.6\) months. (The data were simulated with a true average of 14.)</p>
<p>The naive average of the 361 completed lifetimes is 4.6 months, a third of the truth.</p>`,
  why: T`<p>This is the dial position where the likelihood of the lab peaks, for lifetimes with no memory (the exponential model of week 3). The formula says: events per unit of exposure time give the rate, and the average lifetime is one over the rate.</p>`
});
SVL.formula("u05-ci", {
  title: "Confidence interval for a mean",
  tex: T`\p{xbar}{\bar{x}} \;\p{pm}{\pm}\; \p{t}{t^{*}} \cdot \frac{\p{s}{s}}{\sqrt{\p{n}{n}}}`,
  say: "the sample mean, plus or minus a multiplier times the standard error.",
  parts: [
    ["xbar", T`\bar{x}`, "the sample mean", "The centre of the interval: your best single guess."],
    ["pm", T`\pm`, "plus or minus", "Go the same distance to both sides."],
    ["t", "t^{*}", "the multiplier (“t star”)", "How many standard errors to go out. For 95 % confidence and a large sample it is 1.96; for small samples it is larger (2.26 for n = 10, 2.09 for n = 20), because the standard deviation itself is uncertain. It comes from the t distribution with n − 1 degrees of freedom."],
    ["s", "s", "the sample standard deviation", "The spread of the individual values."],
    ["n", "n", "the sample size", "Under the square root: four times the data halves the width."]
  ],
  example: T`<p>Exercise 5.3: \(n = 80\) receipts, mean \(\bar{x} = 39.92\) euros, standard deviation \(s = 28.45\) euros.</p>
<p>Standard error: \(28.45 / \sqrt{80} = 3.18\). Multiplier for 79 degrees of freedom: \(t^{*} = 1.99\). Margin: \(1.99 \times 3.18 = 6.33\).</p>
<p>Interval: \(39.92 \pm 6.33\), so from €33.59 to €46.25. Headquarters' claim of €50 lies outside it.</p>`
});
SVL.formula("u05-wald", {
  title: "The simple (Wald) interval for a share",
  tex: T`\p{p}{\hat{p}} \;\pm\; \p{z}{1.96} \cdot \sqrt{\frac{\p{pq}{\hat{p}\,(1-\hat{p})}}{\p{n}{n}}}`,
  say: "the observed share, plus or minus 1.96 times its standard error.",
  parts: [
    ["p", T`\hat{p}`, "the observed share", "Successes divided by sample size."],
    ["z", "1.96", "the 95 % multiplier", "From the normal curve."],
    ["pq", T`\hat{p}\,(1-\hat{p})`, "noise of a yes/no outcome", "Estimated from the same sample. Here lies the weakness: if the observed share is 0, this term is 0 and the interval collapses to a point."],
    ["n", "n", "the sample size", "The number of cases."]
  ],
  example: T`<p>412 of 500 customers are satisfied (exercise 5.4): \(\hat{p} = 0.824\). Standard error: \(\sqrt{0.824 \times 0.176 / 500} = 0.017\). Interval: \(0.824 \pm 0.033\), from 79.1 % to 85.7 %. The Wilson interval gives 78.8 % to 85.5 %: with a large sample and a share away from the edges the two agree.</p>
<p>3 of 40: the simple interval runs from −0.7 % to 15.7 %, which includes impossible negative values. Wilson gives 2.6 % to 19.9 %.</p>`
});
SVL.formula("u05-rule3", {
  title: "The rule of three",
  tex: T`\text{no event in } \p{n}{n} \text{ trials} \;\;\Longrightarrow\;\; \p{p}{p} \;\lesssim\; \frac{\p{three}{3}}{\p{n}{n}} \quad \text{(with 95 \% confidence)}`,
  say: "if nothing happened in n trials, the true rate is, with 95 percent confidence, at most about 3 divided by n.",
  parts: [
    ["n", "n", "number of trials without an event", "Parts inspected, patients treated, flights flown."],
    ["p", "p", "the true rate of the event", "Unknown. It need not be zero just because you saw none."],
    ["three", "3", "the number three", T`It comes from \(-\ln(0.05) = 3.0\): the rate at which seeing nothing in n trials would itself be a 5 % coincidence.`]
  ],
  example: T`<p>60 inspected units, no defect (exercise 5.4): the defect rate is below about \(3/60 = 5\,\%\). The supplier's claim “our defect rate is 0 %” is not supported; “below 5 %” is. To claim “below 1 %” they would need 300 units without a defect.</p>`
});

/* ------------------------------------------------------------------ labs */
SVL.lab("u05-tanks", {
  title: "Three recipes for counting tanks",
  lead: T`Tanks carry serial numbers 1, 2, 3, … up to an unknown total. A few are captured at random. Each row shows what one recipe would estimate, over 2,000 imaginary captures.`,
  controls: [R("N", "True number of tanks", 300, 3000, 20, 1380, { sim: true }), R("k", "Tanks captured", 3, 40, 1, 12, { sim: true }), B("again", "2,000 new captures", { again: true })],
  plots: [{ id: "a", height: 130, title: "Recipe A: twice the average serial number" }, { id: "b", height: 130, title: "Recipe B: the largest serial number seen" }, { id: "c", height: 130, title: "Recipe C: the largest number, plus one average gap" }],
  stats: [["a", "A: bias / typical error"], ["b", "B: bias / typical error"], ["c", "C: bias / typical error"]],
  sim(L) {
    const { N, k } = L.s, r = L.rng, A = [], Bb = [], Cc = []; let first = null;
    for (let i = 0; i < 2000; i++) { const pick = new Set(); while (pick.size < k) pick.add(1 + r.int(N)); let s = 0, mx = 0; pick.forEach(v => { s += v; if (v > mx) mx = v; }); A.push(2 * s / k - 1); Bb.push(mx); Cc.push(mx * (1 + 1 / k) - 1); if (!first) first = [...pick].sort((x, y) => x - y); }
    L.data = { A, B: Bb, C: Cc, first };
  },
  draw(L) {
    const N = L.s.N, d = L.data, lo = L.s.k < 8 ? 0 : N * 0.45, hi = L.s.k < 8 ? N * 2 : N * 1.6;
    [["a", d.A, "blue"], ["b", d.B, "orange"], ["c", d.C, "aqua"]].forEach(([id, v, col]) => {
      const P = L.P[id], h = S.hist(v, lo, hi, 60), bias = S.mean(v) - N, rmse = Math.sqrt(S.mean(v.map(x => (x - N) ** 2)));
      P.begin([lo, hi], [0, Math.max(...h.counts) * 1.2], { yaxis: false, grid: false, xlabel: id === "c" ? "estimated number of tanks" : null });
      P.hist(h, { color: col }).vline(N, { dash: false, color: "ink", label: "truth" }).vline(S.mean(v), { color: "ink2", label: "average estimate", dy: 20, left: S.mean(v) < N });
      L.set(id, (bias >= 0 ? "+" : "") + fmt(bias, 0) + " / " + fmt(rmse, 0));
    });
    const rm = v => Math.sqrt(S.mean(v.map(x => (x - N) ** 2)));
    L.say(`One capture as an example: serial numbers ${d.first.join(", ")}. Recipe A says ${fmt(d.A[0], 0)}, B says ${fmt(d.B[0], 0)}, C says ${fmt(d.C[0], 0)}; the truth is ${fmt(N, 0)}. Over all 2,000 captures, B is always too low (it can never exceed the truth) yet still lands closer on average than the unbiased A. C keeps B's tightness and removes its bias: typical error ${fmt(rm(d.C), 0)} against ${fmt(rm(d.A), 0)} for A.`);
  },
  read: T`<p>Each row is a histogram of 2,000 estimates from one recipe. The solid line is the true number of tanks; the dashed line is where the recipe lands on average. A good recipe has its pile centred on the solid line (no bias) and narrow (little scatter).</p>`,
  tryit: ["Which recipe would you have chosen before looking? Which has the narrowest pile?", "Capture more tanks. Which recipe improves fastest?", "Why can recipe A give an estimate that is smaller than the largest serial number seen, which is clearly impossible?"],
  shows: T`<p>An estimator is judged by where its estimates centre and how widely they scatter. Unbiased is good, close is better, and the best recipe uses the right piece of the data: here the largest number, not the average.</p>`
});

SVL.lab("u05-nminus1", {
  title: T`Why divide by \(n - 1\)?`,
  lead: T`The true variance of the population is 100. Thousands of samples are drawn, and for each the variance is computed twice: dividing the sum of squares by \(n\), and by \(n-1\). The bars show the average result of each version.`,
  controls: [R("n", "Sample size", 2, 30, 1, 5, { sim: true }), B("again", "Draw 20,000 new samples", { again: true })],
  plots: [{ id: "main", height: 230, label: "Average variance estimate when dividing by n and by n minus 1, compared with the true variance" }],
  stats: [["a", "Average when dividing by n"], ["b", "Average when dividing by n − 1"], ["th", "Theory for dividing by n"]],
  sim(L) { const n = L.s.n, r = L.rng; let a = 0, b = 0; for (let i = 0; i < 20000; i++) { let s = 0, ss = 0; for (let k = 0; k < n; k++) { const x = r.norm(0, 10); s += x; ss += x * x; } const q = ss - s * s / n; a += q / n; b += q / (n - 1); } L.data = [a / 20000, b / 20000]; },
  draw(L) {
    const P = L.P.main, [a, b] = L.data, n = L.s.n;
    P.begin([-0.6, 1.6], [0, 125], { xticks: [0, 1], xnames: ["divide by n", "divide by n − 1"], ylabel: "average estimated variance" });
    P.bars([0, 1], [a, b], { w: 1, maxw: 24, color: ["orange", "blue"] }).hline(100, { dash: false, color: "ink", label: "true variance 100" });
    P.text(0, a, fmt(a, 1), { align: "center", dy: -7, color: "ink" }).text(1, b, fmt(b, 1), { align: "center", dy: -7, color: "ink" });
    L.set("a", fmt(a, 1)); L.set("b", fmt(b, 1)); L.set("th", fmt(100 * (n - 1) / n, 1));
    L.say(T`Dividing by \(n = ${n}\) gives ${fmt(a, 1)} on average: too small by the factor \((n-1)/n = ${fmt((n - 1) / n, 2)}\). The reason: distances are measured from the sample's own mean, and the sample mean is by construction the point closest to the sample's values. The true mean is a bit further away, so the true distances are a bit larger. Dividing by \(n-1\) makes up for exactly that.`);
  },
  read: T`<p>Two bars: the long-run average of each version of the variance formula. The line is the true variance.</p>`,
  tryit: ["Set the sample size to 2. How bad is dividing by n?", "Raise it to 30. Does the choice still matter much?"],
  shows: T`<p>Dividing by n underestimates the variance, noticeably so in small samples. One “degree of freedom” has been used up by estimating the mean, leaving n − 1.</p>`
});

SVL.lab("u05-mle", {
  title: "Turn the dial until the data are least surprising",
  lead: T`200 subscribers. Filled dots have cancelled after the time shown. Hollow squares are still subscribed: all we know is that they will stay <i>at least</i> that long. The curve is an exponential model whose average lifetime you set.`,
  controls: [R("th", "Average lifetime assumed by the model", 2, 40, 0.5, 6, { unit: "months" }), O("mode", "Customers who are still subscribed", [["use", "use them: “at least this long”"], ["drop", "ignore them"]], "use", { seg: true }), B("best", "Jump to the best value", { primary: true }), B("again", "New customers", { again: true })],
  plots: [{ id: "data", height: 210, title: "The data and the model" }, { id: "ll", height: 210, title: "How well each dial position explains the data (log-likelihood)" }],
  stats: [["d", "Cancelled / still subscribed"], ["mle", "Best value (maximum likelihood)"], ["naive", "Average of completed lifetimes"], ["truth", "True average (simulation)"]],
  sim(L) { const r = L.rng, t = [], e = []; for (let i = 0; i < 200; i++) { const life = r.exp(1 / 14), lim = r.unif(1, 18); t.push(Math.min(life, lim)); e.push(life <= lim ? 1 : 0); } L.data = { t, e }; },
  best(L) { const { t, e } = L.data, d = S.sum(e); return L.s.mode === "use" ? S.sum(t) / d : S.sum(t.filter((_, i) => e[i])) / d; },
  actions: { best(L) { L.ctl.th.set(Math.round(L.def.best(L) * 2) / 2); } },
  draw(L) {
    const { t, e } = L.data, th = L.s.th, use = L.s.mode === "use", d = S.sum(e), tot = use ? S.sum(t) : S.sum(t.filter((_, i) => e[i])), ll = x => -d * Math.log(x) - tot / x, best = tot / d, P = L.P.data;
    P.begin([0, 45], [0, 1], { yaxis: false, grid: false, xlabel: "months as a subscriber" });
    P.fn(x => 0.14 + Math.min(0.86, 4.875 * D.expo.pdf(x, 1 / th)), 0, 45, { color: "aqua" });
    const ev = t.filter((_, i) => e[i]), ce = t.filter((_, i) => !e[i]);
    P.dots(ev, ev.map((_, i) => 0.03 + 0.035 * (i % 3)), { color: "blue", r: 3.2 });
    if (use) P.dots(ce, ce.map((_, i) => 0.03 + 0.035 * (i % 3)), { color: "orange", r: 3.2, shape: "square", hollow: true });
    P.vline(th, { label: "model's average: " + fmt(th, 1), color: "aqua" });
    P.legend([{ label: "cancelled after this time", color: "blue", kind: "dot" }, { label: "still subscribed after this time", color: "orange", kind: "square" }, { label: "the model: how lifetimes would be spread", color: "aqua" }]);
    const Q = L.P.ll, xs = S.linspace(2, 40, 160), ys = xs.map(ll), top = ll(best);
    Q.begin([2, 40], [top - 60, top + 6], { xlabel: "average lifetime assumed (months)", yaxis: false, grid: false });
    Q.line(xs, ys, { color: "blue" }).vline(best, { color: "ink2", label: "peak at " + fmt(best, 1) }).dots([th], [ll(th)], { color: "aqua", r: 6 });
    Q.hover(h => ({ x: h.x, pts: [[h.x, ll(h.x), "blue"]], title: "assumed average " + fmt(h.x, 1) + " months", rows: [["log-likelihood", fmt(ll(h.x), 1), "blue"], ["below the peak by", fmt(top - ll(h.x), 1)]] }));
    L.set("d", d + " / " + (200 - d)); L.set("mle", fmt(best, 1) + " months"); L.set("naive", fmt(S.mean(ev), 1) + " months"); L.set("truth", "14.0 months");
    const gap = top - ll(th);
    L.say((gap < 0.05 ? "You are at the peak. " : `Your dial position is ${fmt(gap, 1)} log-units below the peak: under this setting the observed data would be ${gap > 20 ? "astronomically" : "about " + fmt(Math.exp(gap), gap > 5 ? 0 : 1) + " times"} less probable than under the best one. `) + (use ? `Using the still-subscribed customers, the best value is ${fmt(best, 1)} months.` : `Ignoring the still-subscribed customers, the best value is ${fmt(best, 1)} months, far below the true 14: the long-stayers were thrown away.`));
  },
  read: T`<p>Top: each mark is one customer at the number of months observed. The green curve is the model for the current dial setting. Bottom: for every dial setting, how well it explains the data; higher is better, and the peak is the maximum-likelihood estimate.</p>`,
  tryit: ["Start at 6 months and slide to the right. Watch the dot climb the lower curve and find the peak by hand.", "Switch to “ignore them”. Where is the peak now? Compare with the truth.", "Why do still-subscribed customers pull the estimate upwards? Look at where the hollow squares sit."],
  shows: T`<p>Maximum likelihood picks the model setting under which the data you actually saw are most probable. Because it only needs the probability of what was observed, it handles “at least this long” as naturally as exact values.</p>`
});

SVL.lab("u05-ci", {
  title: "A hundred studies, a hundred intervals",
  lead: T`The true mean is 50. Each vertical line is the confidence interval of one independent study. Intervals that miss the truth are shown in red.`,
  controls: [R("n", "Sample size of each study", 3, 200, 1, 20, { sim: true }), O("conf", "Confidence level", [[0.8, "80 %"], [0.9, "90 %"], [0.95, "95 %"], [0.99, "99 %"]], 0.95, { seg: true, sim: true }), O("pop", "Population", [["bell", "bell-shaped"], ["skew", "very lopsided"]], "bell", { seg: true, sim: true }), B("again", "100 new studies", { again: true, primary: true })],
  plots: [{ id: "main", height: 300, label: "One hundred confidence intervals from repeated studies, with those missing the true mean highlighted" }],
  stats: [["hit", "Intervals containing the truth"], ["cum", "Over all studies drawn so far"], ["w", "Average width"]],
  init(L) { L.tot = [0, 0]; L.key = ""; },
  sim(L) {
    const { n, conf, pop } = L.s, r = L.rng, q = D.t.q(1 - (1 - conf) / 2, n - 1), out = [], key = n + "|" + conf + "|" + pop; if (key !== L.key) { L.tot = [0, 0]; L.key = key; }
    for (let i = 0; i < 100; i++) { const x = S.range(n, () => (pop === "bell" ? r.norm(50, 15) : r.lnorm(Math.log(50) - 0.5, 1))), m = S.mean(x), se = S.sd(x) / Math.sqrt(n); out.push([m, m - q * se, m + q * se]); }
    L.data = out; L.tot[0] += out.filter(c => c[1] <= 50 && 50 <= c[2]).length; L.tot[1] += 100;
  },
  draw(L) {
    const d = L.data, P = L.P.main, hit = d.filter(c => c[1] <= 50 && 50 <= c[2]).length, lim = Math.max(18, S.quantile(d.map(c => Math.max(50 - c[1], c[2] - 50)), 0.97) * 1.1);
    P.begin([0, 101], [50 - lim, 50 + lim], { xlabel: "study number", ylabel: "estimated mean" });
    P.hline(50, { dash: false, color: "ink", label: "true mean" });
    d.forEach((c, i) => { const ok = c[1] <= 50 && 50 <= c[2]; P.vbar(i + 1, c[1], c[2], { color: ok ? "blue" : "red", cap: 0, width: ok ? 1.6 : 2.4, mid: c[0], r: ok ? 2 : 3 }); });
    P.legend([{ label: "interval contains the truth", color: "blue" }, { label: "interval misses", color: "red" }]);
    P.hover(h => { const i = Math.round(h.x) - 1; if (i < 0 || i > 99) return null; const c = d[i]; return { x: i + 1, title: "study " + (i + 1), rows: [["estimate", fmt(c[0], 1)], ["interval", fmt(c[1], 1) + " to " + fmt(c[2], 1), c[1] <= 50 && 50 <= c[2] ? "blue" : "red"]] }; });
    L.set("hit", hit + " of 100"); L.set("cum", pct(L.tot[0] / L.tot[1]) + " of " + fmt(L.tot[1], 0)); L.set("w", fmt(S.mean(d.map(c => c[2] - c[1])), 1));
    const cov = L.tot[0] / L.tot[1];
    L.say(`${hit} of these 100 intervals contain the true mean; ${100 - hit} miss it. No single study can know which kind it is. ` + (L.s.pop === "skew" && L.s.n < 60 && L.tot[1] >= 300 && cov < L.s.conf - 0.02 ? `Over ${fmt(L.tot[1], 0)} studies the hit rate is ${pct(cov)}, below the promised ${pct(L.s.conf, 0)}: with a very lopsided population and small samples, the interval's assumptions do not quite hold. Note on which side most misses happen.` : `In the long run the hit rate approaches the confidence level, ${pct(L.s.conf, 0)}. That long-run rate is all that “confidence” means.`));
  },
  read: T`<p>Each vertical line is one study: the dot is its sample mean, the line its interval. The horizontal line is the truth, which is the same for all studies.</p>`,
  tryit: ["Press “100 new studies” several times. The number of red intervals changes, but stays around 5.", "Quadruple the sample size. The intervals become half as long. Does the number of misses change?", "Choose 99 % confidence. What do you pay for fewer misses?", "Lopsided population with sample size 10: draw several hundred studies and watch the long-run hit rate."],
  shows: T`<p>The interval moves from study to study; the truth does not. “95 % confidence” is the share of intervals that catch the truth, and for any one interval you never learn whether it did.</p>`
});

SVL.lab("u05-wilson", {
  title: "When the simple interval fails", simulated: false,
  lead: T`Both curves show how often a “95 %” interval for a share really contains the truth, for every possible true share. They are calculated exactly, not simulated. Below, both intervals for one concrete result.`,
  controls: [R("n", "Sample size", 5, 200, 1, 40), R("k", "Successes observed", 0, 40, 1, 3)],
  plots: [{ id: "cov", height: 250, title: "Actual hit rate of a nominal 95 % interval" }, { id: "one", height: 120, title: "The two intervals for your result" }],
  stats: [["wa", "Simple interval"], ["wi", "Wilson interval"], ["minw", "Lowest hit rate, simple"], ["mini", "Lowest hit rate, Wilson"]],
  on: { n(L) { L.ctl.k.range(0, L.s.n); L.cache = null; } },
  draw(L) {
    const { n, k } = L.s, P = L.P.cov;
    if (!L.cache || L.cache.n !== n) {
      const ps = S.linspace(0.01, 0.99, 197), wa = S.range(n + 1, j => S.wald(j, n)), wi = S.range(n + 1, j => S.wilson(j, n)), cw = [], ci = [];
      ps.forEach(p => { let a = 0, b = 0; for (let j = 0; j <= n; j++) { const q = D.binom.pmf(j, n, p); if (wa[j][0] <= p && p <= wa[j][1]) a += q; if (wi[j][0] <= p && p <= wi[j][1]) b += q; } cw.push(a); ci.push(b); });
      L.cache = { n, ps, cw, ci };
    }
    const { ps, cw, ci } = L.cache;
    P.begin([0, 1], [0.6, 1], { xlabel: "true share", xfmt: v => pct(v, 0), yfmt: v => pct(v, 0), ylabel: "share of intervals that contain the truth" });
    P.hline(0.95, { color: "ink", label: "promised: 95 %" }).line(ps, cw.map(v => Math.max(v, 0.6)), { color: "orange", width: 1.6 }).line(ps, ci, { color: "blue", width: 1.6 });
    P.legend([{ label: "simple (Wald) interval", color: "orange" }, { label: "Wilson interval", color: "blue" }]);
    P.hover(h => { const i = Math.round(S.clamp((h.x - 0.01) / 0.98, 0, 1) * 196); return { x: ps[i], title: "true share " + pct(ps[i], 0), rows: [["simple interval hits", pct(cw[i]), "orange"], ["Wilson interval hits", pct(ci[i]), "blue"]] }; });
    const a = S.wald(k, n), b = S.wilson(k, n), Q = L.P.one;
    Q.begin([-0.05, 1], [0, 1], { yaxis: false, grid: false, xgrid: true, xfmt: v => pct(v, 0) });
    Q.rect(-0.05, 0, 0, 1, { color: "mute", alpha: 0.3 }).hbar(0.68, a[0], a[1], { color: "orange", width: 3, mid: k / n, shape: "square", r: 5 }).hbar(0.3, b[0], b[1], { color: "blue", width: 3, mid: k / n, r: 5 });
    L.set("wa", pct(a[0]) + " to " + pct(a[1])); L.set("wi", pct(b[0]) + " to " + pct(b[1])); L.set("minw", pct(Math.min(...cw))); L.set("mini", pct(Math.min(...ci)));
    L.say(`For ${k} of ${n}: the simple interval is ${pct(a[0])} to ${pct(a[1])}` + (a[0] < 0 ? ", reaching into impossible negative shares" : k === 0 || k === n ? ", an interval of zero width that claims certainty" : "") + `. Wilson gives ${pct(b[0])} to ${pct(b[1])}. Across all possible true shares, the simple interval's hit rate falls as low as ${pct(Math.min(...cw), 0)} and averages ${pct(S.mean(cw), 0)}; Wilson's lowest is ${pct(Math.min(...ci), 0)}, at a few isolated shares, and its average is ${pct(S.mean(ci), 0)}.`);
  },
  read: T`<p>Top: for each possible true share (left to right), how often the interval would really contain it. A good method stays close to the 95 % line. The jagged shape comes from counts being whole numbers. Bottom: the two intervals for the result you entered; the grey zone left of 0 % is impossible.</p>`,
  tryit: ["Sample size 40, 0 successes. What does each method say?", "Where along the top chart is the simple interval worst? What kind of products or events have shares there?", "Raise the sample size to 200. Has the simple interval become safe everywhere?"],
  shows: T`<p>The simple interval promises 95 % and delivers much less for rare events and small samples, which is exactly where intervals matter most. The Wilson interval costs nothing extra and keeps the promise on average, with only small dips.</p>`
});

SVL.lab("u05-boot", {
  title: "The bootstrap: resample your own sample",
  lead: T`An A/B test of a recommendation engine (exercise 5.5): 12,000 visitors per variant, about 95 % of whom buy nothing. The quantity of interest is the percentage lift in revenue per visitor. There is no simple formula for its margin of error.`,
  controls: [B("one", "Draw one resample"), B("many", "Draw 2,000 resamples", { primary: true }), B("again", "New experiment", { again: true })],
  plots: [{ id: "main", height: 270, label: "Histogram of bootstrap replicates of the revenue lift" }],
  stats: [["obs", "Observed lift"], ["k", "Resamples"], ["se", "Bootstrap standard error"], ["ci", "95 % interval (middle 95 % of resamples)"], ["neg", "Resamples with no lift"]],
  sim(L) {
    const r = L.rng, mk = (p, mu) => { const k = r.binom(12000, p); return S.range(k, () => r.lnorm(mu, 1)); };
    L.A = mk(0.05, 3.6); L.Bv = mk(0.056, 3.65); L.boot = []; L.last = null; L.obs = (S.sum(L.Bv) - S.sum(L.A)) / S.sum(L.A);
  },
  rep(L) { const r = L.rng, one = a => { const k = r.binom(12000, a.length / 12000); let s = 0; for (let i = 0; i < k; i++) s += a[r.int(a.length)]; return s / 12000; }; const a = one(L.A), b = one(L.Bv); L.last = [a, b]; L.boot.push((b - a) / a); },
  actions: { one(L) { L.def.rep(L); }, many(L) { for (let i = 0; i < 2000; i++) L.def.rep(L); } },
  draw(L) {
    const P = L.P.main, bt = L.boot, lo = -0.4, hi = 0.8, h = S.hist(bt, lo, hi, 60), s = S.sorted(bt), k = bt.length, c0 = k >= 40 ? S.quantileSorted(s, 0.025) : NaN, c1 = k >= 40 ? S.quantileSorted(s, 0.975) : NaN;
    P.begin([lo, hi], [0, Math.max(6, ...h.counts) * 1.2], { xlabel: "lift in revenue per visitor", xfmt: v => (v > 0 ? "+" : "") + pct(v, 0), ylabel: "resamples" });
    if (k >= 40) P.rect(c0, 0, c1, Math.max(6, ...h.counts) * 1.2, { color: "blue", alpha: 0.1 });
    P.hist(h, { color: "blue" }).vline(0, { dash: false, color: "ink2", label: "no lift" }).vline(L.obs, { label: "observed " + pct(L.obs, 0), dy: 20 });
    P.legend([{ label: "lift in each resample", color: "blue", kind: "rect" }, { label: "middle 95 % of the resamples", color: "blue", kind: "area" }]);
    L.set("obs", (L.obs > 0 ? "+" : "") + pct(L.obs)); L.set("k", fmt(k, 0)); L.set("se", k > 20 ? pct(S.sd(bt)).replace(" %", " pts") : "–"); L.set("ci", k >= 40 ? pct(c0, 0) + " to " + pct(c1, 0) : "–"); L.set("neg", k ? pct(bt.filter(v => v <= 0).length / k) : "–");
    L.say(!k ? `Control: €${fmt(S.sum(L.A) / 12000, 2)} per visitor from ${L.A.length} buyers. Variant: €${fmt(S.sum(L.Bv) / 12000, 2)} from ${L.Bv.length} buyers. That is a lift of ${pct(L.obs, 0)}. How much of it is luck? Draw a resample.` : k < 40 ? `Resample ${k}: 12,000 visitors drawn at random, with replacement, from each group's own 12,000. Control €${fmt(L.last[0], 2)}, variant €${fmt(L.last[1], 2)} per visitor: a lift of ${pct((L.last[1] - L.last[0]) / L.last[0], 0)}. The same data, drawn again with replacement, give a different lift every time.` : `The observed lift is ${pct(L.obs, 0)}, but resampling the same data gives anything from ${pct(c0, 0)} to ${pct(c1, 0)}. ` + (c0 > 0 ? "The whole interval is above zero: the lift is very probably real, though its size is uncertain." : "The interval includes zero: a lift this large could well be luck. Revenue is dominated by a few very large orders, and whether they happen to fall into one group or the other decides the result."));
  },
  read: T`<p>Each resample adds one block at the lift it produced. The pile shows how much the lift would vary between repetitions of the experiment. The shaded band is the middle 95 % of the pile, used as the confidence interval.</p>`,
  tryit: ["Draw single resamples and read the description below the chart each time.", "Draw 2,000. Is zero inside the shaded band?", "Run a few new experiments. The true lift is the same each time (about +18 %). How different are the observed lifts?"],
  shows: T`<p>The bootstrap turns “how uncertain is this number?” into a computation that works for any statistic. Here it also delivers a sobering message: with a metric dominated by rare large orders, even 24,000 visitors pin the lift down only roughly.</p>`
});
})();
