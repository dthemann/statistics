/* Unit 6 — Hypothesis testing (notebook 06_hypothesis_testing.ipynb) */
(function () {
"use strict";
const S = SVLStats, { R, C, B, O, fmt, pct, pval } = SVL, T = String.raw;

SVL.unit({
  n: 6, part: 2, title: "Hypothesis testing", short: "Hypothesis tests", nb: "06_hypothesis_testing",
  ask: "Could this result be nothing but chance?",
  time: [60, 180, 300],
  goals: [
    "say in one sentence what a p-value is, and what it is not",
    "read the picture behind every test: a null distribution, an observed value and a tail area",
    "explain the two ways a test can be wrong, and the four things that decide its power",
    "pick the right test for one group, two separate groups, before-and-after pairs and yes/no outcomes",
    "build a permutation test by shuffling labels",
    "tell “statistically significant” apart from “large enough to matter”"
  ],
  html: T`
<h2>The idea: a trial for a claim</h2>
<aside class="plain"><p>You see a difference. A new checkout page sold more, a drug lowered blood pressure, a coin landed heads 61 times out of 100. Before you believe it, ask one sober question: <b>would I see something like this fairly often even if nothing were going on?</b> A hypothesis test answers exactly that question, and nothing more.</p></aside>
<p>The reasoning works like a court trial. The accused is presumed innocent; the court asks how hard the evidence would be to explain if that were true.</p>
<div class="table-wrap"><table class="table">
<thead><tr><th>In court</th><th>In statistics</th><th>In plain words</th></tr></thead>
<tbody>
<tr><td>Presumed innocent</td><td>[[null hypothesis]] \(H_0\)</td><td>“Nothing is going on”: the coin is fair, the drug does nothing, the two pages sell equally well.</td></tr>
<tr><td>The prosecution's claim</td><td>[[alternative hypothesis]] \(H_1\)</td><td>The effect you suspect.</td></tr>
<tr><td>The evidence</td><td>[[test statistic]]</td><td>One number that sums up how far your data are from “nothing is going on”.</td></tr>
<tr><td>Beyond reasonable doubt</td><td>[[significance level]] \(\alpha\)</td><td>How rare a result must be before you stop believing in chance. Usually 5 %, fixed before you look at the data.</td></tr>
<tr><td>Guilty</td><td>reject \(H_0\)</td><td>Chance alone is a poor explanation.</td></tr>
<tr><td>Not guilty</td><td>fail to reject \(H_0\)</td><td>The evidence is too weak. That is not proof of innocence.</td></tr>
</tbody></table></div>
<p>The number that measures “how hard to explain by chance” is the [[p-value]]. It is a probability, so it lies between 0 and 1. Small means surprising.</p>
<div data-predict="u06-p1"></div>
<div data-lab="u06-coin"></div>
<div data-formula="u06-pvalue"></div>
<aside class="trap"><p>The p-value is <b>not</b> the probability that the null hypothesis is true, and it is not “the probability that the result is due to chance”. It is worked out in a world where the null hypothesis <i>is</i> true. It tells you how the data look from inside that world; it cannot tell you how likely that world is. That second question needs Bayes' theorem (weeks 2 and 12).</p></aside>

<h2>From a difference to one number: the t statistic</h2>
<aside class="plain"><p>A dairy fills bottles labelled 500 ml. Twenty-five bottles average 498.5 ml. Is 1.5 ml a lot or a little? You cannot tell from the 1.5 alone. It depends on how much the average of 25 bottles normally wobbles. So we measure the gap with a ruler whose unit is “one typical wobble of the average”. That unit is the [[standard error]], and the gap measured in it is called <b>t</b>.</p></aside>
<div data-formula="u06-t"></div>
<div data-lab="u06-t"></div>
<p>The curve in the lab is the [[t distribution]]. It describes which values of t turn up when the null hypothesis is true. It looks like the bell curve but has thicker tails when the sample is small, because with few measurements the standard deviation \(s\) is itself uncertain. The number that sets the thickness is called [[degrees of freedom]]; for one sample it is \(n-1\).</p>
<aside class="key"><p>A two-sided test at level \(\alpha\) rejects the reference value exactly when that value lies outside the \((1-\alpha)\) [[confidence interval]] from week 5. Test and interval always agree. The interval tells you more: it lists every value the test would not reject.</p></aside>

<h2>Two ways to be wrong, and power</h2>
<aside class="plain"><p>Think of a smoke detector. It can make two different mistakes: it can shriek when you only burnt toast (a false alarm), or stay silent while the kitchen burns (a miss). Make it more sensitive and you get fewer misses but more false alarms. A test has the same two mistakes, and the same trade-off.</p></aside>
<div class="table-wrap"><table class="table">
<thead><tr><th></th><th>In truth nothing is going on (\(H_0\) true)</th><th>In truth there is an effect (\(H_0\) false)</th></tr></thead>
<tbody>
<tr><td><b>Test says “effect”</b></td><td><b>[[Type I error]]</b>, a false alarm. Happens with probability \(\alpha\), which you choose.</td><td>Correct. The probability of this is the <b>[[power]]</b>, written \(1-\beta\).</td></tr>
<tr><td><b>Test says “no evidence”</b></td><td>Correct.</td><td><b>[[Type II error]]</b>, a miss. Its probability is called \(\beta\).</td></tr>
</tbody></table></div>
<p>You set \(\alpha\). You do not set \(\beta\) directly; it follows from four things: how big the true effect is, how noisy the measurements are, how many you take, and the \(\alpha\) you chose. The next lab lets you pull all four levers.</p>
<div data-lab="u06-power"></div>
<aside class="trap"><p>A study with low power is a bad study before it starts. It will probably miss a real effect, and if it does cross the line, the effect it reports is usually exaggerated (week 8 shows why). Planning the sample size for 80 to 90 % power is the cure.</p></aside>

<h2>What p-values do over many studies</h2>
<p>One study gives one p-value, and it is tempting to treat it as a fixed property of the question. It is not. Repeat the same study with new people and the p-value jumps around wildly. The lab runs the same two-group experiment two thousand times.</p>
<div data-lab="u06-dance"></div>

<h2>Which test for which data?</h2>
<p>All the classic tests share one skeleton: <b>an observed difference, divided by its standard error</b>. What changes is how the standard error is computed, and that depends on how the data were collected.</p>
<ul>
<li><b>Two separate groups</b> (patients on drug and patients on placebo): use [[Welch's t-test]]. It lets the two groups have different spreads.</li>
<li><b>The same units measured twice</b> (each van with and without a fuel additive): use the [[paired t-test]]. It looks only at the change within each unit, so differences between units cannot hide the effect.</li>
<li><b>Yes/no outcomes</b> (bought or not, cured or not): compare [[proportion|proportions]] with a z-test.</li>
</ul>
<div data-formula="u06-welch"></div>
<div data-lab="u06-paired"></div>
<div data-formula="u06-pairedt"></div>
<div data-formula="u06-propz"></div>
<aside class="trap"><p>Running the two-group test on paired data throws away the pairing and usually hides a real effect. Running a paired test on unrelated groups is simply wrong. The design of the study decides the test, not the look of the numbers.</p></aside>

<h2>No formula needed: shuffle the labels</h2>
<aside class="plain"><p>Suppose the new physiotherapy does nothing at all. Then it makes no difference which patients we happened to call “new” and which “standard”: the labels are arbitrary stickers. So peel the stickers off, shuffle them, stick them back at random and look at the difference between the two groups again. Do this a thousand times and you have seen what differences pure chance produces. If the real difference is bigger than almost all of them, chance is a poor explanation.</p></aside>
<div data-lab="u06-perm"></div>
<p>This is a [[permutation test]]. It needs no bell curve and works for any summary you like: averages, medians, ratios. Its limits are that it tests “the two groups are completely alike”, and that with very few observations there are only few possible shuffles, so tiny p-values are impossible.</p>

<h2>Significant is not the same as important</h2>
<aside class="plain"><p>“Statistically significant” means only: probably not exactly zero. It says nothing about size. With a million visitors, a difference nobody would ever notice becomes “highly significant”. With twenty patients, a difference that could save lives may fail to reach significance. So always ask two separate questions: <b>is it real?</b> and <b>is it big enough to care?</b></p></aside>
<div data-lab="u06-relevance"></div>
<div data-formula="u06-cohend"></div>
`,
  work: T`<p><b>Did the field campaign lift new patient starts?</b> A pharma affiliate runs an education programme in 40 hospital accounts and keeps 40 comparable accounts as controls. The outcome is the change in new patient starts per account between the quarter before and the quarter after.</p>
<ul>
<li>The comparison of two separate groups of accounts is a Welch t-test on the <i>changes</i>. Looking at changes rather than levels is a form of pairing: each account is its own baseline, so large and small accounts no longer drown the effect.</li>
<li>Decide before the data arrive what counts as worthwhile, for example “at least 2 extra starts per account and quarter”. Report the estimated lift with its 95 % interval and compare the interval with that threshold, exactly as in the last lab.</li>
<li>In a clinical trial the same logic is formalised: the primary endpoint, the test and \(\alpha\) are fixed in the protocol, and “clinically relevant” is defined in advance (in the notebook's blood-pressure exercise: at least 5 mmHg).</li>
</ul>
<p>If the accounts were not chosen at random, a significant difference still does not prove that the programme caused it. That is the subject of weeks 8 and 15.</p>`,
  quiz: [
    { q: T`A test gives \(p = 0.03\). Which statement is correct?`, options: ["There is a 3 % chance that the null hypothesis is true.", "If the null hypothesis were true, a result at least this extreme would occur in about 3 % of studies.", "There is a 97 % chance that the effect is real.", "The effect is large."], answer: 1, why: "The p-value is computed inside the world where the null hypothesis holds. It describes how surprising the data are in that world. It is not the probability of the hypothesis, and it says nothing about the size of the effect." },
    { q: "A study finds no significant difference (p = 0.40) between a new and an old treatment, with 12 patients per group. What follows?", options: ["The treatments are equally good.", "The new treatment is worse.", "The study was too small to tell; look at how wide the confidence interval is.", "The p-value was calculated wrongly."], answer: 2, why: "Absence of evidence is not evidence of absence. With 12 patients per group the test has little power, so it would miss even a sizeable effect. A wide confidence interval that includes both “no effect” and “large effect” shows this directly." },
    { q: "You quadruple the sample size and leave everything else as it is. What happens to the power?", options: ["It stays the same; only α matters.", "It goes up, because the standard error halves and the two sampling distributions overlap less.", "It goes down, because more data means more noise.", "It becomes exactly 1."], answer: 1, why: T`The standard error is \(\sigma/\sqrt{n}\). Four times the data halves it, both curves in the power lab become narrower, and less of the “effect” curve falls on the wrong side of the critical value.` },
    { q: "Each of 12 vans is driven one month with and one month without a fuel additive. Which test fits?", options: ["Welch's t-test for two independent groups", "The paired t-test on the 12 differences", "A two-proportion z-test", "No test is possible with 12 vans"], answer: 1, why: "The same vans are measured twice, so the two columns are not independent. The paired test works on the difference within each van and removes the large differences between vans from the comparison." },
    { q: "An online shop tests a new button on 2 million visitors per group and finds p < 0.001 for a lift of 0.02 percentage points. What is the sensible conclusion?", options: ["Roll it out at once: p is tiny.", "The effect is almost certainly real, but it may be too small to be worth anything. Compare the interval with what matters commercially.", "The test must be broken.", "Repeat the test until p is above 0.05."], answer: 1, why: "With huge samples even negligible differences become statistically significant. Significance answers “is it zero?”; the effect size and its interval answer “does it matter?”." }
  ],
  traps: [
    "Reading the p-value as the probability that the null hypothesis is true.",
    "Treating “not significant” as proof that there is no effect.",
    "Choosing one-sided or two-sided, or the test itself, after looking at the data.",
    "Using a two-group test on paired data (or the other way round).",
    "Reporting “significant” without the size of the effect and its interval.",
    "Treating p = 0.049 and p = 0.051 as fundamentally different results."
  ],
  terms: [
    ["null hypothesis", T`The starting assumption that nothing is going on: no effect, no difference. Written \(H_0\). A test asks how well the data fit this assumption.`],
    ["alternative hypothesis", T`The claim you suspect is true instead: there is an effect or a difference. Written \(H_1\).`],
    ["test statistic", "One number computed from the data that measures how far they are from what the null hypothesis predicts. Examples: t, z, F, chi-square."],
    ["p-value", "The probability, worked out under the assumption that the null hypothesis is true, of getting a result at least as extreme as the one observed. Small values mean the data would be surprising if nothing were going on."],
    ["significance level", T`The threshold \(\alpha\) for the p-value, fixed in advance (often 0.05). If the p-value is at or below it, the result is called statistically significant. It equals the false-alarm rate you are willing to accept.`],
    ["null distribution", "The pattern of values the test statistic would take over many repetitions if the null hypothesis were true. The p-value is a tail area of this distribution."],
    ["Type I error", T`A false alarm: the test rejects the null hypothesis although it is true. Its probability is \(\alpha\).`],
    ["Type II error", T`A miss: the test does not reject the null hypothesis although there is a real effect. Its probability is called \(\beta\).`],
    ["power", T`The probability that a test detects an effect that really exists, \(1-\beta\). It grows with the size of the effect, with the sample size and with \(\alpha\), and shrinks with noise.`],
    ["t distribution", "The bell-shaped distribution of the t statistic when the null hypothesis is true. It has thicker tails than the normal curve for small samples and becomes the normal curve for large ones."],
    ["degrees of freedom", T`A number that says how much independent information is left to estimate the noise. For one sample of size n it is \(n-1\), because one piece of information was used to compute the average.`],
    ["Welch's t-test", "The standard test for comparing the averages of two separate groups. Unlike the older Student test it does not assume that both groups are equally spread out."],
    ["paired t-test", "A test for before-and-after or matched data. It turns each pair into one difference and tests whether the average difference is zero."],
    ["permutation test", "A test that builds the null distribution by shuffling the group labels many times and recomputing the statistic each time. It needs no assumption about bell curves."],
    ["effect size", "A measure of how big a difference is, as opposed to how sure we are that it exists. Examples: the difference itself in natural units, or Cohen's d."],
    ["Cohen's d", "The difference between two averages divided by the standard deviation. It says how many “typical spreads” the groups are apart; 0.2 is usually called small, 0.5 medium, 0.8 large."]
  ],
  nbnote: "Sections 1 to 10 repeat this week's ideas with code; section 4 adds the comparison of Student's and Welch's test that the session only mentions.",
  exercises: [
    ["6.1", "One-sample t-test", "Is the filling machine under-filling?", "Food production"],
    ["6.2", "Welch two-sample t-test", "Does the new drug lower blood pressure?", "Clinical trial"],
    ["6.3", "Paired t-test", "Does the fuel additive pay off?", "Fleet management"],
    ["6.4", "Two-proportion z-test", "Did the redesigned checkout convert better?", "E-commerce A/B test"],
    ["6.5", "Permutation test", "A new physiotherapy protocol with a tiny sample", "Rehabilitation medicine"]
  ]
});

SVL.predict("u06-p1", { q: "A fair coin is flipped 100 times. Before you touch the lab: how often would you expect to see 61 or more heads, or 39 or fewer?", options: ["In about 1 of 3 experiments", "In about 1 of 10 experiments", "In about 1 of 30 experiments", "In about 1 of 1,000 experiments"], answer: 2, why: "The exact answer is 3.5 %, roughly 1 in 30. Most people guess that 61 heads is either quite normal or almost impossible; the lab shows where it really sits." });

/* ------------------------------------------------------------------ formulas */
SVL.formula("u06-pvalue", {
  title: "The p-value",
  tex: T`\p{p}{p} \;=\; \p{P}{P}\big(\,\p{ext}{\text{a result at least as extreme as the one observed}} \;\p{bar}{\big|}\; \p{h0}{H_0 \text{ is true}}\,\big)`,
  say: "the p-value is the probability of a result at least as extreme as the one observed, given that the null hypothesis is true.",
  parts: [
    ["p", "p", "the p-value", "A number between 0 and 1. Close to 0: the data would be very surprising if nothing were going on. Close to 1: entirely ordinary."],
    ["P", T`P(\cdot)`, "probability of", "The share of all imaginable repetitions of the study in which the thing inside the brackets happens."],
    ["ext", T`\text{at least as extreme}`, "your result or anything even further out", "Not only the exact result you got (any exact result is unlikely), but every result that would speak against the null hypothesis at least as strongly. In the coin lab these are the red bars."],
    ["bar", T`\big|`, "“given that”", "The vertical bar sets the scene. Everything to its right is assumed to be true while the probability is worked out."],
    ["h0", T`H_0`, "the null hypothesis", "The assumption that nothing is going on. The whole calculation happens inside this imagined world."]
  ],
  example: T`<p>61 heads in 100 flips. For a fair coin, results at least 11 away from the expected 50 (so 61 or more, or 39 or fewer) have a combined probability of 0.035. So \(p = 0.035\): about 1 fair coin in 30 would look at least this lopsided.</p>`,
  why: T`<p>We ask about “at least as extreme” because single outcomes are always improbable: even the most likely result, exactly 50 heads, has a probability of only 8 %. What matters is how far out in the tail your result lies.</p>`
});
SVL.formula("u06-t", {
  title: "The one-sample t statistic",
  tex: T`\p{t}{t} \;=\; \frac{\p{xbar}{\bar{x}} - \p{mu0}{\mu_0}}{\p{s}{s} \,/\, \sqrt{\p{n}{n}}}`,
  say: "t equals the sample average minus the reference value, divided by the standard error, which is the standard deviation over the square root of the sample size.",
  parts: [
    ["t", "t", "the t statistic", "How many standard errors the sample average lies away from the reference value. Around 0: nothing unusual. Beyond about ±2: rare if the reference value were right."],
    ["xbar", T`\bar{x}`, "the sample average (say “x bar”)", "Add up your measurements and divide by how many there are. The bar on top always means “average of”."],
    ["mu0", T`\mu_0`, "the reference value (say “mu nought”)", "The value claimed by the null hypothesis, here the 500 ml printed on the label. The Greek letter μ stands for a true average; the small 0 marks it as the one belonging to the null hypothesis."],
    ["s", "s", "the sample standard deviation", "The typical distance of a single measurement from the average. It measures how noisy the individual bottles are."],
    ["n", "n", "the sample size", "How many measurements you took. It sits under a square root: to halve the standard error you need four times as many measurements."]
  ],
  example: T`<p>25 bottles, average \(\bar{x} = 498.48\) ml, standard deviation \(s = 2.43\) ml, label \(\mu_0 = 500\) ml.</p>
<p>Standard error: \(2.43 / \sqrt{25} = 2.43 / 5 = 0.486\) ml. Gap: \(498.48 - 500 = -1.52\) ml. So \(t = -1.52 / 0.486 = -3.13\).</p>
<p>The average lies about three standard errors below the label. With 24 degrees of freedom such a value, or a more extreme one, has probability \(p = 0.0045\): strong evidence that the machine is under-filling. These are the numbers of exercise 6.1.</p>`,
  why: T`<p>Top: the signal, how far the data are from the claim. Bottom: the noise, how much an average of \(n\) values wobbles by chance. A test statistic is nearly always a signal divided by noise.</p>`
});
SVL.formula("u06-welch", {
  title: "Welch's t statistic for two separate groups",
  tex: T`\p{t}{t} \;=\; \frac{\p{diff}{\bar{x}_1 - \bar{x}_2}}{\sqrt{\dfrac{\p{v1}{s_1^2}}{\p{n1}{n_1}} + \dfrac{\p{v2}{s_2^2}}{\p{n2}{n_2}}}}`,
  say: "t equals the difference between the two group averages, divided by the standard error of that difference.",
  parts: [
    ["t", "t", "the t statistic", "The difference between the groups, measured in standard errors."],
    ["diff", T`\bar{x}_1 - \bar{x}_2`, "difference of the two averages", "The small numbers 1 and 2 are labels for the groups: average of group 1 minus average of group 2."],
    ["v1", T`s_1^2`, "variance of group 1", "The standard deviation of group 1, squared. Squaring is what lets the uncertainties of the two groups be added."],
    ["n1", T`n_1`, "size of group 1", "The number of measurements in group 1. Dividing the variance by it gives the squared standard error of that group's average."],
    ["v2", T`s_2^2`, "variance of group 2", "The same for group 2."],
    ["n2", T`n_2`, "size of group 2", "The number of measurements in group 2."]
  ],
  example: T`<p>Blood-pressure trial (exercise 6.2): drug group \(n_1 = 45\), average change \(-7.96\) mmHg, \(s_1 = 14.46\); placebo \(n_2 = 42\), average change \(-1.21\) mmHg, \(s_2 = 9.25\).</p>
<p>Difference: \(-7.96 - (-1.21) = -6.75\) mmHg. Standard error: \(\sqrt{14.46^2/45 + 9.25^2/42} = \sqrt{4.65 + 2.04} = 2.59\). So \(t = -6.75 / 2.59 = -2.61\), which gives \(p = 0.011\).</p>`,
  why: T`<p>The uncertainties of two independent averages add up as squares, like the two short sides of a right-angled triangle. That is why the two terms sit under one square root.</p>`
});
SVL.formula("u06-pairedt", {
  title: "The paired t statistic",
  tex: T`\p{t}{t} \;=\; \frac{\p{dbar}{\bar{d}}}{\p{sd}{s_d} \,/\, \sqrt{\p{n}{n}}}`,
  say: "t equals the average of the differences, divided by the standard error of that average.",
  parts: [
    ["t", "t", "the t statistic", "How many standard errors the average change lies away from zero."],
    ["dbar", T`\bar{d}`, "the average difference (“d bar”)", "For every unit take “after minus before”, then average these differences."],
    ["sd", T`s_d`, "standard deviation of the differences", "How much the individual changes vary. Differences between units have dropped out, so this is usually much smaller than the spread of the raw measurements."],
    ["n", "n", "the number of pairs", "Not the number of measurements: 12 vans measured twice are 12 pairs."]
  ],
  example: T`<p>Fuel additive (exercise 6.3): 12 vans, average change \(\bar{d} = -0.353\) litres per 100 km, \(s_d = 0.247\).</p>
<p>Standard error: \(0.247 / \sqrt{12} = 0.0713\). So \(t = -0.353 / 0.0713 = -4.95\) and \(p = 0.0004\). The same data analysed as two separate groups give \(p = 0.52\): the saving is invisible because the vans differ from each other far more than the additive changes any of them.</p>`
});
SVL.formula("u06-propz", {
  title: "The z statistic for two proportions",
  tex: T`\p{z}{z} \;=\; \frac{\p{diff}{\hat{p}_1 - \hat{p}_2}}{\sqrt{\p{pool}{\hat{p}\,(1-\hat{p})}\left(\dfrac{1}{\p{n1}{n_1}} + \dfrac{1}{\p{n2}{n_2}}\right)}}`,
  say: "z equals the difference between the two observed shares, divided by the standard error that this difference would have if both groups shared one common rate.",
  parts: [
    ["z", "z", "the z statistic", "The difference in standard errors, read against the standard normal curve: beyond ±1.96 is significant at the 5 % level."],
    ["diff", T`\hat{p}_1 - \hat{p}_2`, "difference of the observed shares", "A hat on a letter means “estimated from the data”. \\(\\hat{p}_1\\) is the share of successes in group 1, for example buyers divided by visitors."],
    ["pool", T`\hat{p}\,(1-\hat{p})`, "the noise of a yes/no outcome", "\\(\\hat{p}\\) without a number is the pooled share: all successes of both groups divided by all observations. The product is largest at 50 % and small for rare events."],
    ["n1", T`n_1`, "size of group 1", "How many observations group 1 has."],
    ["n2", T`n_2`, "size of group 2", "How many observations group 2 has."]
  ],
  example: T`<p>Checkout test (exercise 6.4): A converts 594 of 15,230 visitors (3.90 %), B converts 671 of 15,118 (4.44 %). Pooled share: \(1{,}265 / 30{,}348 = 4.17\,\%\).</p>
<p>Standard error: \(\sqrt{0.0417 \times 0.9583 \times (1/15{,}230 + 1/15{,}118)} = 0.00229\). So \(z = (0.0390 - 0.0444) / 0.00229 = -2.35\) and \(p = 0.019\).</p>`,
  why: T`<p>The null hypothesis says both groups have the same rate, so the best guess for that one rate uses all the data together. That is why the pooled share appears in the noise term.</p>`
});
SVL.formula("u06-cohend", {
  title: "Cohen's d: the difference in units of spread",
  tex: T`\p{d}{d} \;=\; \frac{\p{diff}{\bar{x}_1 - \bar{x}_2}}{\p{sp}{s_{\text{pooled}}}}`,
  say: "d equals the difference between the two averages divided by the pooled standard deviation.",
  parts: [
    ["d", "d", "Cohen's d", "How many standard deviations the two groups are apart. It does not depend on the sample size, so it measures the size of an effect, not our certainty about it."],
    ["diff", T`\bar{x}_1 - \bar{x}_2`, "difference of the averages", "The same top line as in the t statistic."],
    ["sp", T`s_{\text{pooled}}`, "pooled standard deviation", "One typical spread for both groups together: a weighted average of the two group variances, then the square root. Note what is missing compared with t: there is no division by the square root of n."]
  ],
  example: T`<p>Blood-pressure trial: difference \(-6.75\) mmHg, pooled standard deviation 12.23 mmHg, so \(d = -6.75 / 12.23 = -0.55\). The drug group lies about half a standard deviation below placebo, a medium-sized effect by the usual rule of thumb.</p>`
});

/* ------------------------------------------------------------------ labs */
SVL.lab("u06-coin", {
  title: "The p-value is a tail area", simulated: false,
  lead: T`A coin lands heads 61 times in 100 flips. Bent, or just luck? Each bar shows how often that number of heads turns up <b>if the coin is fair</b>.`,
  controls: [R("n", "Number of flips", 20, 400, 10, 100), R("k", "Heads you observed", 0, 100, 1, 61),
    O("side", "What counts as “at least as extreme”?", [["two", "Both directions"], ["one", "Only more heads"]], "two", { seg: true }),
    O("alpha", T`Your threshold \(\alpha\)`, [[0.01, "1 %"], [0.05, "5 %"], [0.1, "10 %"]], 0.05, { seg: true })],
  plots: [{ id: "main", height: 290, label: "Probability of each number of heads for a fair coin, with the results at least as extreme as the observed one highlighted" }],
  stats: [["exp", "Expected for a fair coin"], ["p", "p-value"], ["dec", T`Decision at your \(\alpha\)`]],
  on: { n(L) { L.ctl.k.range(0, L.s.n); L.ctl.k.set(Math.round(L.s.n * 0.61)); } },
  draw(L) {
    const { n, k, side, alpha } = L.s, P = L.P.main, sd = Math.sqrt(n) / 2, lo = Math.max(0, Math.floor(Math.min(n / 2 - 4.6 * sd, k - 2))), hi = Math.min(n, Math.ceil(Math.max(n / 2 + 4.6 * sd, k + 2)));
    const ext = j => (side === "two" ? Math.abs(j - n / 2) >= Math.abs(k - n / 2) - 1e-9 : j >= k), ks = [], ps = [], cols = []; let p = 0;
    for (let j = 0; j <= n; j++) { const q = S.d.binom.pmf(j, n, 0.5); if (ext(j)) p += q; if (j >= lo && j <= hi) { ks.push(j); ps.push(q); cols.push(ext(j) ? "red" : "blue"); } }
    P.begin([lo - 0.6, hi + 0.6], [0, S.d.binom.pmf(Math.floor(n / 2), n, 0.5) * 1.18], { xlabel: "number of heads in " + n + " flips", ylabel: "probability if the coin is fair", yfmt: v => pct(v, v < 0.1 ? 1 : 0) });
    P.bars(ks, ps, { color: cols, w: 1 }).vline(k, { label: "you observed " + k, left: k > n / 2 });
    P.legend([{ label: "less extreme than your result", color: "blue", kind: "rect" }, { label: "at least as extreme: these bars add up to the p-value", color: "red", kind: "rect" }]);
    P.hover(q => { const j = Math.round(q.x); if (j < lo || j > hi) return null; return { x: j, title: j + " heads", rows: [["probability for a fair coin", pct(S.d.binom.pmf(j, n, 0.5), 2), ext(j) ? "red" : "blue"]] }; });
    L.set("exp", fmt(n / 2, n % 2 ? 1 : 0) + " heads"); L.set("p", pval(p)); L.set("dec", p <= alpha ? "reject “fair”" : "cannot reject “fair”");
    const one = p > 0 ? Math.max(1, Math.round(1 / p)) : Infinity;
    L.say(`If the coin were fair, a result at least this lopsided would turn up in about <b>${p >= 0.5 ? "every second experiment or more often" : "1 of " + fmt(one, 0) + " experiments"}</b> (${SVL.peq(p)}). ` + (p <= alpha ? `That is rarer than your threshold of ${pct(alpha, 0)}, so you stop believing in a fair coin.` : `That is not rare enough to pass your threshold of ${pct(alpha, 0)}. You have no good evidence against a fair coin, which is not the same as proof that it is fair.`));
  },
  read: T`<p>Left to right: every possible number of heads. Bar height: how likely that number is for a fair coin. The dashed line marks your result. Red bars are the results that speak against “fair” at least as strongly as yours.</p>`,
  tryit: ["Move the observed heads from 50 outwards. At which count does the p-value first drop below 5 %?", "Keep the share at 61 % but raise the number of flips to 400. The same share is now far more convincing. Why?", "Switch to “Only more heads”. The p-value halves. When would that be an honest choice?"],
  shows: T`<p>A p-value is an area: the combined probability of all results at least as extreme as yours, in a world where nothing is going on. More data make the fair-coin bars bunch tightly around 50 %, so the same share lands much further out in the tail.</p>`
});

SVL.lab("u06-t", {
  title: "t counts standard errors", simulated: false,
  lead: T`The dairy from exercise 6.1: bottles labelled 500 ml, a sample of 25. Change the sample and watch how the same gap becomes convincing or not.`,
  controls: [R("m", "Sample average", 496, 504, 0.1, 498.5, { unit: "ml" }), R("s", "Standard deviation of single bottles", 0.5, 8, 0.1, 2.4, { unit: "ml" }), R("n", "Number of bottles", 4, 150, 1, 25)],
  plots: [{ id: "ruler", height: 130, title: "The gap, with the standard error as ruler", label: "Sample average and its 95 percent confidence interval compared with the label value 500 ml" }, { id: "dist", height: 230, title: "Where this t falls if the label were right", label: "t distribution with the two tail areas beyond the observed t shaded" }],
  stats: [["se", "Standard error"], ["t", "t"], ["df", "Degrees of freedom"], ["p", "p-value (two-sided)"], ["ci", "95 % interval for the average"]],
  draw(L) {
    const { m, s, n } = L.s, se = s / Math.sqrt(n), t = (m - 500) / se, df = n - 1, p = 2 * S.d.t.sf(Math.abs(t), df), q = S.d.t.q(0.975, df), ciL = m - q * se, ciH = m + q * se;
    const R1 = L.P.ruler, w = Math.max(4.2, Math.abs(m - 500) + q * se + 0.6);
    R1.begin([500 - w, 500 + w], [0, 1], { yaxis: false, grid: false, xlabel: "millilitres" });
    R1.vline(500, { label: "label: 500 ml", dash: false, color: "ink2" });
    for (let k = -8; k <= 8; k++) { const x = m + k * se; if (Math.abs(x - 500) <= w && k !== 0) R1.seg(x, 0.42, x, 0.58, { color: "mute", width: 1.5 }); }
    R1.hbar(0.5, ciL, ciH, { color: "blue", width: 3, mid: m, r: 6 }).text(m, 0.5, "average " + fmt(m, 1), { dy: -16, align: "center", color: "ink", size: 12 }).text(m, 0.5, "95 % interval; small ticks are one standard error apart", { dy: 26, align: "center", size: 11 });
    const D2 = L.P.dist, lim = Math.max(4.5, Math.min(12, Math.abs(t) + 1.2)), f = x => S.d.t.pdf(x, df);
    D2.begin([-lim, lim], [0, 0.42], { yaxis: false, grid: false, xlabel: "t = gap in standard errors" });
    D2.shade(f, -lim, -Math.abs(t), { color: "red", alpha: 0.5 }).shade(f, Math.abs(t), lim, { color: "red", alpha: 0.5 }).fn(f, -lim, lim, { color: "blue" }).fn(x => S.d.norm.pdf(x), -lim, lim, { color: "mute", width: 1.2, dash: [3, 3] });
    D2.vline(S.clamp(t, -lim, lim), { label: "your t = " + fmt(t, 2), left: t > 0 });
    D2.legend([{ label: "t distribution with " + df + " degrees of freedom", color: "blue" }, { label: "normal curve for comparison", color: "mute", kind: "dash" }, { label: "p-value: both tails beyond your t", color: "red", kind: "area" }]);
    D2.hover(h => ({ x: h.x, title: "t = " + fmt(h.x, 2), rows: [["chance of a t at least this far from 0", pval(2 * S.d.t.sf(Math.abs(h.x), df)), "red"]] }));
    L.set("se", fmt(se, 3) + " ml"); L.set("t", fmt(t, 2)); L.set("df", String(df)); L.set("p", pval(p)); L.set("ci", fmt(ciL, 2) + " to " + fmt(ciH, 2) + " ml");
    const inCI = ciL <= 500 && 500 <= ciH;
    L.say(`The average lies <b>${fmt(Math.abs(t), 1)} standard errors ${t < 0 ? "below" : "above"}</b> the label. ` + (p <= 0.05 ? `If the machine were set to 500 ml, that would happen in only ${pval(p) === "< 0.0001" ? "fewer than 1 in 10,000" : pct(p, p < 0.01 ? 2 : 1) + " of"} samples. The 95 % interval does not contain 500 ml: test and interval agree.` : `That is well within what chance produces (${SVL.peq(p)}). The 95 % interval ${inCI ? "contains" : "just misses"} 500 ml.`));
  },
  read: T`<p>Top: the blue bar is the range of plausible true averages; the grey line is the label. Bottom: the curve shows which t values chance produces when the label is right; the red tails are the p-value.</p>`,
  tryit: ["Start from the default (t ≈ −3.1). Reduce the number of bottles to 6 without changing anything else. What happens to t, and why?", "Set the average to 499.5 ml. How many bottles do you need before the test notices a half-millilitre shortfall?", "With 4 bottles, compare the blue curve with the dashed normal curve. Where do they differ?"],
  shows: T`<p>The same gap of 1.5 ml can be overwhelming evidence or no evidence at all. What counts is the gap divided by the standard error, and the standard error shrinks with the square root of the sample size.</p>`
});

SVL.lab("u06-power", {
  title: T`\(\alpha\), \(\beta\) and power in one picture`, simulated: false,
  lead: T`Two worlds side by side. Blue: the averages a study would produce if nothing were going on (true mean 100). Green: the averages it would produce if the true mean were higher. The dashed line is the rule “call it an effect if the average lands to the right”.`,
  controls: [R("eff", "True effect (shift of the green world)", 0, 12, 0.5, 5), R("sd", "Noise: standard deviation of one measurement", 5, 30, 1, 15), R("n", "Sample size", 4, 200, 1, 16),
    O("alpha", T`False-alarm rate \(\alpha\) you accept`, [[0.01, "1 %"], [0.05, "5 %"], [0.1, "10 %"]], 0.05, { seg: true })],
  plots: [{ id: "main", height: 280, label: "Sampling distributions of the average under the null hypothesis and under the alternative, with alpha, beta and power shaded" }, { id: "curve", height: 170, title: "Power as the sample grows", label: "Power as a function of sample size" }],
  stats: [["se", "Standard error"], ["a", T`\(\alpha\) (false alarm)`], ["b", T`\(\beta\) (miss)`], ["pw", "Power"]],
  draw(L) {
    const { eff, sd, n, alpha } = L.s, se = sd / Math.sqrt(n), z = S.d.norm.q(1 - alpha), crit = 100 + z * se, beta = S.d.norm.cdf(crit, 100 + eff, se), P = L.P.main;
    const lo = 100 - 1.5 * sd, hi = 112 + 1.5 * sd, f0 = x => S.d.norm.pdf(x, 100, se), f1 = x => S.d.norm.pdf(x, 100 + eff, se);
    P.begin([lo, hi], [0, f0(100) * 1.2], { yaxis: false, grid: false, xlabel: "average of the sample" });
    P.shade(f1, crit, hi, { color: "aqua", alpha: 0.16 }).shade(f1, lo, crit, { color: "aqua", alpha: 0.55 }).shade(f0, crit, hi, { color: "blue", alpha: 0.6 });
    P.fn(f0, lo, hi, { color: "blue" }).fn(f1, lo, hi, { color: "aqua" }).vline(crit, { label: "call it an effect →" });
    P.text(crit + 0.9 * se, f0(crit + 0.9 * se) * 0.35, "α", { color: "ink", weight: 600, size: 14, align: "center" });
    if (beta > 0.03) P.text(Math.min(crit - 0.5 * se, 100 + eff - 0.3 * se), f1(Math.min(crit - 0.5 * se, 100 + eff - 0.3 * se)) * 0.4, "β", { color: "ink", weight: 600, size: 14, align: "center" });
    P.legend([{ label: "if nothing is going on (true mean 100)", color: "blue" }, { label: "if the effect is real (true mean " + fmt(100 + eff, 1) + ")", color: "aqua" }, { label: "α: false alarms", color: "blue", kind: "rect" }, { label: "β: misses", color: "aqua", kind: "rect" }]);
    P.hover(h => ({ x: h.x, title: "cut-off at " + fmt(h.x, 1), rows: [["false alarms with this cut-off", pct(S.d.norm.sf(h.x, 100, se)), "blue"], ["misses with this cut-off", pct(S.d.norm.cdf(h.x, 100 + eff, se)), "aqua"]] }));
    const C2 = L.P.curve, ns = S.range(197, i => i + 4), pw = m => S.d.norm.sf(100 + z * sd / Math.sqrt(m), 100 + eff, sd / Math.sqrt(m));
    C2.begin([4, 200], [0, 1], { xlabel: "sample size", yfmt: v => pct(v, 0), yticks: [0, 0.2, 0.4, 0.6, 0.8, 1] });
    C2.hline(0.8, { label: "usual target: 80 %", color: "ink2" }).line(ns, ns.map(pw), { color: "aqua" }).dots([n], [1 - beta], { color: "aqua", r: 5 });
    C2.hover(h => { const m = Math.round(S.clamp(h.x, 4, 200)); return { x: m, pts: [[m, pw(m), "aqua"]], title: "n = " + m, rows: [["power", pct(pw(m)), "aqua"]] }; });
    L.set("se", fmt(se, 2)); L.set("a", pct(alpha, 0)); L.set("b", pct(beta)); L.set("pw", pct(1 - beta));
    const need = ns.find(m => pw(m) >= 0.8);
    L.say(eff === 0 ? "With no true effect the two worlds coincide: every “effect” the test announces is a false alarm, and that happens in " + pct(alpha, 0) + " of studies." : `A study of this size would detect the effect in <b>${pct(1 - beta, 0)}</b> of attempts and miss it in ${pct(beta, 0)}. ` + (need ? (need <= n ? "That reaches the usual target of 80 %." : `For 80 % power you would need about ${need} measurements.`) : "Even 200 measurements would not reach 80 % power for an effect this small."));
  },
  read: T`<p>Each curve shows where the sample average tends to land in one of the two worlds. The dark blue tail right of the line is \(\alpha\): false alarms. The dark green area left of the line is \(\beta\): real effects that go unnoticed. The pale green area is the power.</p>`,
  tryit: ["Quadruple the sample size from 16 to 64. Both curves get narrower. What happens to β?", "Lower α from 5 % to 1 %. You get fewer false alarms. What do you pay for it?", "Set the effect to 2. How large a sample would you need? This is why small effects are expensive to prove."],
  shows: T`<p>Power is not a property of the test alone. It is decided by effect size, noise, sample size and \(\alpha\) together. The only lever you fully control is usually the sample size, which is why it should be planned before the study.</p>`
});

SVL.lab("u06-dance", {
  title: "The same study, two thousand times",
  lead: T`Two groups, a true difference that you choose, and 2,000 repetitions of the identical experiment. Each repetition produces its own p-value.`,
  controls: [R("d", "True difference (in standard deviations)", 0, 1, 0.05, 0.5, { sim: true }), R("n", "People per group", 5, 200, 5, 30, { sim: true }), B("again", "Run 2,000 new studies", { again: true, primary: true })],
  plots: [{ id: "hist", height: 230, title: "The 2,000 p-values", label: "Histogram of p-values from 2000 simulated studies" }, { id: "ci", height: 250, title: "The first 40 studies: estimated difference with 95 % interval", label: "Estimated differences and confidence intervals of the first 40 simulated studies" }],
  cols: 2,
  stats: [["sig", "Studies with p ≤ 0.05"], ["th", "Power by formula"], ["range", "Middle half of the p-values"]],
  sim(L) {
    const { d, n } = L.s, r = L.rng, ps = [], first = [];
    for (let i = 0; i < 2000; i++) { const a = r.normArr(n, d, 1), b = r.normArr(n, 0, 1), w = S.welch(a, b); ps.push(w.p); if (i < 40) first.push({ diff: w.diff, ci: w.ci(0.95), p: w.p }); }
    L.data = { ps, first };
  },
  draw(L) {
    const { ps, first } = L.data, { d, n } = L.s, H = L.P.hist, h = S.hist(ps, 0, 1, 20), share = ps.filter(p => p <= 0.05).length / ps.length;
    H.begin([0, 1], [0, Math.max(...h.counts) * 1.12], { xlabel: "p-value", ylabel: "number of studies" });
    H.hist(h, { color: h.counts.map((_, i) => (i === 0 ? "red" : "blue")) });
    H.legend([{ label: "p ≤ 0.05: “significant”", color: "red", kind: "rect" }, { label: "p > 0.05", color: "blue", kind: "rect" }]);
    H.hover(q => { const i = Math.min(19, Math.max(0, Math.floor(q.x * 20))); return { title: "p between " + fmt(i / 20, 2) + " and " + fmt((i + 1) / 20, 2), rows: [["studies", fmt(h.counts[i], 0), i === 0 ? "red" : "blue"]] }; });
    const Cc = L.P.ci, lim = Math.max(1, ...first.map(f => Math.max(Math.abs(f.ci[0]), Math.abs(f.ci[1])))) * 1.05;
    Cc.begin([0, 41], [-lim, lim], { xlabel: "study number", ylabel: "estimated difference" });
    Cc.hline(0, { dash: false, color: "ink2", label: "no difference" }); if (d > 0) Cc.hline(d, { color: "aqua", label: "truth" });
    first.forEach((f, i) => Cc.vbar(i + 1, f.ci[0], f.ci[1], { color: f.p <= 0.05 ? "red" : "blue", mid: f.diff, cap: 0, r: 3 }));
    Cc.hover(q => { const i = Math.round(q.x) - 1; if (i < 0 || i > 39) return null; const f = first[i]; return { x: i + 1, title: "study " + (i + 1), rows: [["estimated difference", fmt(f.diff, 2)], ["95 % interval", fmt(f.ci[0], 2) + " to " + fmt(f.ci[1], 2)], ["p-value", pval(f.p), f.p <= 0.05 ? "red" : "blue"]] }; });
    const sp = S.sorted(ps);
    L.set("sig", pct(share)); L.set("th", d === 0 ? "5.0 % (= α)" : "≈ " + pct(S.powerTwoSample(d, n))); L.set("range", pval(S.quantileSorted(sp, 0.25)) + " to " + pval(S.quantileSorted(sp, 0.75)));
    L.say(d === 0 ? `There is no true difference, yet <b>${pct(share)}</b> of the studies are “significant”. That is the false-alarm rate α at work: when nothing is going on, every p-value is equally likely, so 5 % of them fall below 0.05.` : `The effect is real in every single study, but only <b>${pct(share, 0)}</b> of them detect it. The others would report “no significant difference”, and a reader of one such study might wrongly conclude there is no effect.`);
  },
  read: T`<p>Left: each bar counts the studies whose p-value fell into that range; the red bar holds the “significant” ones. Right: one vertical line per study, showing its estimate and 95 % interval; red intervals exclude zero.</p>`,
  tryit: ["Set the true difference to 0 and run again a few times. The bars stay flat, and the red bar holds about 5 %.", "Set the difference to 0.5 and the group size to 30. The power is only about half. Find the group size that gives 80 %.", "Look at the red intervals on the right when power is low. Do they tend to over- or underestimate the true difference?"],
  shows: T`<p>A p-value is a noisy number. With modest power, identical studies of a real effect return anything from p = 0.001 to p = 0.8. One non-significant study settles nothing, and the significant ones in a low-power setting tend to exaggerate.</p>`
});

SVL.lab("u06-paired", {
  title: "Paired data: let every van be its own control",
  lead: T`Twelve vans drive one month without and one month with a fuel additive (exercise 6.3). The additive truly saves a little fuel. Can the data show it?`,
  controls: [R("between", "How different the vans are from each other", 0.1, 3, 0.1, 1.6, { sim: true, unit: "l" }), R("save", "True saving of the additive", 0, 1, 0.05, 0.35, { sim: true, unit: "l" }), R("noise", "Month-to-month noise of one van", 0.05, 0.8, 0.05, 0.25, { sim: true, unit: "l" }), B("again", "New fleet of 12 vans", { again: true })],
  plots: [{ id: "slope", height: 280, title: "Each line is one van", label: "Fuel consumption of each van without and with the additive" }, { id: "diff", height: 280, title: "The 12 changes (with minus without)", label: "Differences in fuel consumption per van with mean and confidence interval" }],
  cols: 2,
  stats: [["ind", "p-value, vans treated as two separate groups"], ["pair", "p-value, paired"], ["dbar", "Average change"]],
  sim(L) { const { between, save, noise } = L.s, r = L.rng, lvl = r.normArr(12, 9.8, between); L.data = { a: lvl.map(v => v + r.norm(0, noise)), b: lvl.map(v => v - save + r.norm(0, noise)) }; },
  draw(L) {
    const { a, b } = L.data, d = b.map((v, i) => v - a[i]), P = L.P.slope, all = a.concat(b), lo = S.min(all) - 0.4, hi = S.max(all) + 0.4;
    P.begin([-0.5, 1.5], [lo, hi], { xticks: [0, 1], xnames: ["without additive", "with additive"], ylabel: "litres per 100 km" });
    a.forEach((v, i) => { const col = b[i] < v ? "blue" : "orange"; P.seg(0, v, 1, b[i], { color: col, width: 1.8, alpha: 0.85 }); P.dots([0, 1], [v, b[i]], { color: col, r: 4 }); });
    P.legend([{ label: "van used less with the additive", color: "blue" }, { label: "van used more", color: "orange" }]);
    const Q = L.P.diff, t = S.tTest1(d, 0), ci = t.ci(0.95), lim = Math.max(0.6, S.max(d.map(Math.abs)) * 1.15, Math.abs(ci[0]) * 1.1, Math.abs(ci[1]) * 1.1);
    Q.begin([-lim, lim], [0, 1], { yaxis: false, grid: false, xlabel: "change in litres per 100 km (negative = saving)" });
    Q.vline(0, { dash: false, color: "ink2", label: "no change" }).dots(d, d.map((_, i) => 0.62 + 0.05 * ((i * 7) % 5 - 2)), { color: d.map(v => (v < 0 ? "blue" : "orange")), r: 5 });
    Q.hbar(0.3, ci[0], ci[1], { color: "ink", width: 3, mid: t.mean, r: 6, shape: "diamond" }).text(t.mean, 0.3, "average change with 95 % interval", { dy: 24, align: "center", size: 11 });
    const ind = S.welch(b, a);
    L.set("ind", pval(ind.p)); L.set("pair", pval(t.p)); L.set("dbar", fmt(t.mean, 2) + " l/100 km");
    L.say(t.p <= 0.05 && ind.p > 0.05 ? `Treated as two separate groups, the saving is invisible (${SVL.peq(ind.p)}): the vans differ from one another by far more than the additive changes any of them. Looking at each van's own change removes that difference and the saving stands out (${SVL.peq(t.p)}).` : t.p <= 0.05 ? `Both analyses detect the saving here, but the paired one is much more certain (${SVL.peq(t.p)} against ${pval(ind.p)}).` : `With these settings even the paired analysis cannot separate the saving from the month-to-month noise (${SVL.peq(t.p)}).`);
  },
  read: T`<p>Left: a line that slopes down means this van used less fuel with the additive. Right: the same information as one dot per van, the change itself. The black diamond is the average change, the bar its 95 % interval.</p>`,
  tryit: ["Make the vans very different from each other (3 l). The left picture becomes a tangle, the right one does not change at all. Why?", "Make the vans nearly identical (0.1 l). Now the two p-values come close together. When does pairing not help?", "Set the true saving to 0 and draw new fleets. How often does the paired test raise a false alarm?"],
  shows: T`<p>Pairing removes everything that stays the same within a unit from the comparison. The more the units differ from each other, the more a paired design gains over two separate groups.</p>`
});

SVL.lab("u06-perm", {
  title: "A test made of shuffles",
  lead: T`Days until patients can climb stairs after knee surgery, the simulated data of exercise 6.5: 10 patients on the standard protocol, 9 on a new one. The new group was about 10 days faster on average. Could random assignment alone produce that?`,
  controls: [O("stat", "Compare the groups by their", [["mean", "average"], ["median", "median"]], "mean", { seg: true }), B("one", "Shuffle the labels once"), B("many", "Shuffle 1,000 times", { primary: true }), B("reset", "Start over")],
  plots: [{ id: "strip", height: 150, title: "Who carries which label right now", label: "Recovery days of the 19 patients, coloured by their current group label" }, { id: "null", height: 240, title: "Differences produced by shuffling alone", label: "Histogram of group differences after shuffling the labels" }],
  stats: [["obs", "Observed difference (standard − new)"], ["k", "Shuffles so far"], ["p", "Share at least as extreme"], ["w", "Welch test for comparison"]],
  init(L) { L.std = [51, 30, 22, 22, 56, 33, 31, 20, 26, 52]; L.neu = [25, 37, 26, 19, 21, 26, 25, 31, 8]; L.pool = L.std.concat(L.neu); L.lab0 = L.std.map(() => 0).concat(L.neu.map(() => 1)); L.perm = []; L.cur = L.lab0.slice(); },
  on: { stat(L) { L.perm = []; L.cur = L.lab0.slice(); } },
  actions: {
    one(L) { L.cur = L.rng.shuffle(L.lab0.slice()); L.perm.push(L.def.diff(L, L.cur)); },
    many(L) { for (let i = 0; i < 1000; i++) L.perm.push(L.def.diff(L, L.rng.shuffle(L.lab0.slice()))); L.cur = L.rng.shuffle(L.lab0.slice()); },
    reset(L) { L.perm = []; L.cur = L.lab0.slice(); }
  },
  diff(L, lab) { const f = L.s.stat === "mean" ? S.mean : S.median; return f(L.pool.filter((_, i) => lab[i] === 0)) - f(L.pool.filter((_, i) => lab[i] === 1)); },
  draw(L) {
    const obs = L.def.diff(L, L.lab0), P = L.P.strip, shuffled = L.cur.some((v, i) => v !== L.lab0[i]), cnt = {};
    P.begin([0, 62], [0, 1], { yaxis: false, grid: false, xlabel: "days until the patient can climb stairs" });
    const y = L.pool.map((v, i) => { const key = L.cur[i] + ":" + v; cnt[key] = (cnt[key] || 0) + 1; return (L.cur[i] === 0 ? 0.72 : 0.28) + (cnt[key] - 1) * 0.11; });
    P.dots(L.pool, y, { color: L.cur.map(v => (v === 0 ? "blue" : "orange")), shape: L.cur.map(v => (v === 0 ? "circle" : "square")), r: 6 });
    const f = L.s.stat === "mean" ? S.mean : S.median, m0 = f(L.pool.filter((_, i) => L.cur[i] === 0)), m1 = f(L.pool.filter((_, i) => L.cur[i] === 1));
    P.seg(m0, 0.58, m0, 0.9, { color: "blue", width: 2.5 }).seg(m1, 0.14, m1, 0.46, { color: "orange", width: 2.5 });
    P.legend([{ label: "labelled “standard” (" + L.s.stat + " " + fmt(m0, 1) + ")", color: "blue", kind: "circle" }, { label: "labelled “new” (" + L.s.stat + " " + fmt(m1, 1) + ")", color: "orange", kind: "square" }, { label: shuffled ? "labels shuffled: difference " + fmt(m0 - m1, 1) + " days" : "the real labels", color: "mute", kind: "line" }]);
    const Q = L.P.null, lim = 22, h = S.hist(L.perm, -lim, lim, 44), ext = L.perm.filter(v => Math.abs(v) >= Math.abs(obs) - 1e-9).length, p = L.perm.length ? ext / L.perm.length : NaN;
    Q.begin([-lim, lim], [0, Math.max(8, ...h.counts) * 1.15], { xlabel: "difference between the groups after shuffling (days)", ylabel: "shuffles" });
    Q.hist(h, { color: h.counts.map((_, i) => (Math.abs((h.edges[i] + h.edges[i + 1]) / 2) >= Math.abs(obs) - 0.5 ? "red" : "blue")) });
    Q.vline(obs, { label: "observed difference " + fmt(obs, 1) }).vline(-obs, { color: "ink2", alpha: 0.5 });
    Q.legend([{ label: "shuffles less extreme than the observed difference", color: "blue", kind: "rect" }, { label: "at least as extreme", color: "red", kind: "rect" }]);
    L.set("obs", fmt(obs, 1) + " days"); L.set("k", fmt(L.perm.length, 0)); L.set("p", L.perm.length ? pval(p) : "–"); L.set("w", "p = " + pval(S.welch(L.std, L.neu).p));
    L.say(!L.perm.length ? "Press “Shuffle the labels once” and watch the colours move while the numbers stay where they are." : L.perm.length < 200 ? `${L.perm.length} shuffle${L.perm.length > 1 ? "s" : ""} so far. Each one adds a block to the lower chart. Keep going, or run 1,000 at once.` : `In <b>${pct(p)}</b> of ${fmt(L.perm.length, 0)} shuffles, chance alone produced a difference at least as large as the observed one. ${p <= 0.05 ? "That is rare enough to call significant at the 5 % level." : p <= 0.15 ? "That is suggestive but not rare enough for the usual 5 % threshold: the pilot is promising, not conclusive." : "Judged by this summary, a difference like the observed one is nothing unusual: chance produces it quite often. The choice of the summary matters, which is why it must be made before looking at the data."}`);
  },
  read: T`<p>Top: every dot is one patient; its position is fixed, only the colour (the label) changes when you shuffle. The short vertical marks are the two group summaries. Bottom: the pile of differences that shuffling has produced so far, with the real difference as a dashed line.</p>`,
  tryit: ["Shuffle once, several times. The patients stay put; only the labels move. Watch how much the group difference jumps around.", "Run 1,000 shuffles and compare the result with the Welch test on the right.", "Switch to the median. The lower chart becomes lumpy. With 19 patients, a difference of medians can take only few values."],
  shows: T`<p>If the treatment did nothing, the labels would be meaningless, so shuffling them shows what chance alone can do. The p-value is simply the share of shuffles that beat the observed result. No bell curve was assumed anywhere.</p>`
});

SVL.lab("u06-relevance", {
  title: "Is it real? Is it big enough?", simulated: false,
  lead: T`A redesigned checkout (exercise 6.4). The current page converts 4 % of visitors. The redesign is only worth rolling out if it adds at least 0.2 percentage points. The chart shows the result a test of this size would typically give.`,
  controls: [R("lift", "True lift of the redesign", 0, 0.6, 0.02, 0.1, { unit: "pp" }), R("logn", "Visitors per variant", 3, 6.3, 0.05, 4.2, { fmt: v => fmt(Math.round(Math.pow(10, v) / 100) * 100, 0) }), R("mde", "Smallest lift worth having", 0.05, 0.5, 0.05, 0.2, { unit: "pp" })],
  plots: [{ id: "main", height: 190, label: "Typical 95 percent confidence interval for the lift compared with zero and with the smallest worthwhile lift" }, { id: "pn", height: 190, title: "Typical p-value as the test grows", label: "Expected p-value as a function of visitors per variant" }],
  stats: [["ci", "Typical 95 % interval"], ["p", "Typical p-value"], ["v", "Verdict"]],
  draw(L) {
    const { lift, logn, mde } = L.s, n = Math.round(Math.pow(10, logn) / 100) * 100, p0 = 0.04, p1 = p0 + lift / 100, se = n2 => 100 * Math.sqrt(p0 * (1 - p0) / n2 + p1 * (1 - p1) / n2);
    const s = se(n), lo = lift - 1.96 * s, hi = lift + 1.96 * s, pv = 2 * S.d.norm.sf(Math.abs(lift) / s), P = L.P.main, lim = Math.max(0.7, Math.abs(lo) * 1.1, hi * 1.1);
    P.begin([-Math.min(lim, 2.5), Math.min(lim, 2.5)], [0, 1], { yaxis: false, grid: false, xlabel: "lift in percentage points" });
    P.rect(mde, 0, Math.min(lim, 2.5), 1, { color: "aqua", alpha: 0.12 }).vline(0, { dash: false, color: "ink2", label: "no lift" }).vline(mde, { color: "aqua", label: "worth having →", dy: 22 });
    P.hbar(0.45, Math.max(lo, -2.5), Math.min(hi, 2.5), { color: "blue", width: 4, mid: lift, r: 7 });
    const sig = lo > 0, worth = lo >= mde, trivial = hi < mde, verdict = !sig ? (hi < mde ? "no relevant lift" : "inconclusive") : worth ? "real and worthwhile" : trivial ? "real but too small" : "real, size unclear";
    const Q = L.P.pn, xs = S.linspace(3, 6.3, 100), pf = x => { const m = Math.pow(10, x); return Math.max(2 * S.d.norm.sf(Math.abs(lift) / se(m)), 1e-8); };
    Q.begin([1000, 2000000], [1e-6, 1], { xlog: true, ylog: true, xlabel: "visitors per variant", yfmt: v => (v >= 0.01 ? String(v) : v.toExponential(0).replace("e-", "e−")), xfmt: v => (v >= 1e6 ? v / 1e6 + "M" : v / 1e3 + "K") });
    Q.hline(0.05, { label: "0.05", color: "ink2" }).line(xs.map(x => Math.pow(10, x)), xs.map(pf), { color: "blue" }).dots([n], [Math.max(pv, 1e-6)], { color: "blue", r: 5 });
    L.set("ci", fmt(lo, 2) + " to " + fmt(hi, 2) + " pp"); L.set("p", pval(pv)); L.set("v", verdict);
    L.say({ "inconclusive": `The interval reaches from below zero to above the ${fmt(mde, 2)}-point threshold. The test cannot tell “nothing” from “worth having”: it is too small.`, "no relevant lift": "Not significant, and the whole interval lies below the threshold. Here “no relevant effect” is a justified conclusion.", "real and worthwhile": "The whole interval lies above the threshold: the lift is real and big enough. Roll out.", "real but too small": `Statistically significant (${SVL.peq(pv)}), yet the whole interval lies below what is worth having. A real effect that does not matter.`, "real, size unclear": "The lift is real (the interval excludes zero) but the interval still straddles the threshold. More data would settle whether it is big enough." }[verdict]);
  },
  read: T`<p>The blue bar is the range of lifts that fit the data of a typical test of this size. Grey line: no lift. Green zone: lifts that are worth having. Where the bar lies relative to both decides what you can say.</p>`,
  tryit: ["True lift 0.1 points: push the visitors up to a million. The p-value becomes tiny. Has the redesign become worth rolling out?", "True lift 0.3 points, only 3,000 visitors per variant. Not significant. Does that show the redesign is useless?", "Find a setting for each of the five verdicts."],
  shows: T`<p>The p-value mixes two things, effect size and amount of data. The interval separates them: its position shows the size of the effect, its width shows how sure you are. Judge the interval against a threshold that was set for practical reasons.</p>`
});
})();
