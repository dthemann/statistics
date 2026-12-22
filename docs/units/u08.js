/* Unit 8 — Experimental design, power and the pitfalls of testing (notebook 08_experimental_design_power_pitfalls.ipynb) */
(function () {
"use strict";
const S = SVLStats, D = S.d, { R, C, B, O, fmt, pct, pval } = SVL, T = String.raw;

SVL.unit({
  n: 8, part: 2, title: "Designing studies, avoiding traps", short: "Design and pitfalls", nb: "08_experimental_design_power_pitfalls",
  ask: "How do studies go wrong before the first number is analysed?",
  time: [60, 180, 300],
  goals: [
    "explain why randomisation allows causal conclusions and observation does not",
    "recognise Simpson's paradox and resolve it",
    "plan a sample size from the smallest effect worth detecting",
    "explain why small studies that “find something” exaggerate",
    "keep false alarms under control when many tests are run or results are checked repeatedly",
    "spot regression to the mean"
  ],
  html: T`
<h2>The idea: most mistakes are built in before the analysis</h2>
<aside class="plain"><p>The tests of the last two weeks are honest only under conditions: the groups were comparable, the sample size was fixed in advance, one question was asked once. Break those conditions and the numbers still come out looking respectable, but they no longer mean what they say. This unit is about the conditions.</p></aside>

<h2>Why randomise?</h2>
<aside class="plain"><p>Employees who attend a voluntary training perform better afterwards than those who do not. Does the training work? Perhaps. Or perhaps motivated people sign up for trainings <i>and</i> perform better anyway. Motivation is then a [[confounder]]: a third thing that influences both who gets the treatment and how they turn out. The comparison mixes the effect of the training with the effect of being the kind of person who attends.</p></aside>
<p>The cure is to let chance decide who gets the treatment. A coin flip is unrelated to motivation, to age, to anything at all, including influences nobody thought of or could measure. On average the two groups are then alike in everything except the treatment. That is a [[randomised experiment]], and it is the only design in which a difference between the groups can be read as the effect of the treatment without further assumptions. Week 15 deals with what to do when you cannot randomise.</p>

<h2>Simpson's paradox: when the whole contradicts its parts</h2>
<aside class="plain"><p>In 1973 the six largest graduate departments of the University of California at Berkeley, taken together, admitted 45 % of the men who applied but only 30 % of the women. It looked like discrimination. Yet department by department, women were admitted at similar or higher rates than men. Both statements are true. The explanation is a confounder: women applied more often to departments that rejected most applicants of either sex.</p></aside>
<div data-lab="u08-simpson"></div>
<aside class="key"><p>Whenever a comparison of totals and a comparison within subgroups disagree, ask what decides the sizes of the subgroups. Which comparison is the right one depends on the question, and the data alone cannot tell you; you have to think about what causes what.</p></aside>

<h2>How much data do I need? Power analysis</h2>
<aside class="plain"><p>Before a study starts, four numbers are tied together: the smallest effect you care about, the noise in the measurements, the sample size, and the two error rates you accept. Fix any three and the fourth follows. In practice you decide the smallest effect worth detecting and the error rates, and the calculation tells you how many observations you need. Doing this first is called [[power analysis]].</p></aside>
<div data-formula="u08-n"></div>
<div data-lab="u08-power"></div>
<aside class="trap"><p>“We'll run the test for a week and see” is not a plan. If the week delivers a tenth of the visitors needed, the test will most likely miss the improvement you were hoping for, and you will wrongly conclude that the idea did not work.</p></aside>

<h2>The winner's curse: why small studies exaggerate</h2>
<aside class="plain"><p>A small study can only reach significance if its estimate happens to come out large, because its margin of error is wide. So among small studies, the ones that “find something” are exactly those that got lucky and overestimated. If only significant results are reported, the published effects are too big. This is the [[winner's curse]].</p></aside>
<div data-lab="u08-curse"></div>

<h2>Asking many questions: multiple testing</h2>
<aside class="plain"><p>Each test has a 5 % chance of a false alarm when nothing is going on. Run one test and that is a small risk. Run 25 tests, one per customer segment, and a false alarm somewhere becomes more likely than not. Whoever searches long enough will find “significant” results in pure noise.</p></aside>
<div data-formula="u08-fwer"></div>
<div data-predict="u08-p1"></div>
<div data-lab="u08-multi"></div>
<p>Two standard remedies exist. The [[Bonferroni correction]] divides the threshold by the number of tests: with 25 tests a p-value must be below 0.002. It protects against even one false alarm and is strict. The [[false discovery rate]] procedure of Benjamini and Hochberg is more lenient: it accepts that a few of the announced findings are false, and controls their share. Use the first when a single false claim is costly, the second when you are screening for leads to follow up.</p>

<h2>Peeking: “is it significant yet?”</h2>
<aside class="plain"><p>A team looks at its running A/B test every morning and stops as soon as the p-value dips below 0.05. Every look is another chance for random noise to cross the line, and the team stops at exactly the moment when the noise happens to point their way. Even when the two variants are identical, far more than 5 % of such tests end “significant”.</p></aside>
<div data-lab="u08-peek"></div>
<p>The remedies: fix the sample size in advance and look once; or, if you must look early, use a sequential design that demands much stronger evidence at each interim look. The lab computes such a stricter boundary.</p>

<h2>Regression to the mean: the effect that is not there</h2>
<aside class="plain"><p>Choose the 100 road sites with the most accidents last year and install speed cameras. Next year those sites have fewer accidents. Success? Not necessarily. A site makes it into the top 100 partly because it is dangerous and partly because it had an unlucky year. The bad luck does not repeat, so next year looks better whether or not anything was done. Anything selected for being extreme will, on average, be less extreme next time. That is [[regression to the mean]].</p></aside>
<div data-lab="u08-rtm"></div>
<aside class="trap"><p>Regression to the mean is everywhere: the worst-performing sales territories “improve” after a coaching programme, patients enrolled because of very high blood pressure have lower readings at the next visit, last year's top fund disappoints. The only protection is a comparison group selected in the same way and left alone.</p></aside>
`,
  work: T`<p><b>Evaluating a programme for underperforming territories.</b> The 10 territories with the lowest growth last year receive extra coaching. This year, 8 of them have improved.</p>
<ul>
<li>That is what regression to the mean predicts with no coaching at all. Low growth last year was partly bad luck: a lost tender, a wholesaler de-stocking. The proper comparison is with similar low-growth territories that were not coached. Better still: pick 20 low performers and let chance decide which 10 are coached.</li>
<li>With only 10 territories per group the power is small. A quick calculation with the formula above shows which effect could be detected at all; if only an implausibly large one, say so before the programme starts.</li>
<li>If the evaluation then looks at 12 products, 4 customer segments and 3 time windows, 144 comparisons are available, and about 7 will be “significant” by chance alone. Decide on the one main comparison in advance.</li>
</ul>
<p>In clinical trials all of this is regulated: randomisation, a pre-specified primary endpoint, a sample size justified by a power calculation, and adjustment for interim analyses. The rules exist because every trap in this unit has been fallen into.</p>`,
  quiz: [
    { q: "People who drink a glass of wine a day have fewer heart attacks than people who never drink. Why does this not show that wine protects the heart?", options: ["Because the sample is too small.", "Because the groups may differ in other ways (income, health, lifestyle) that also affect the heart.", "Because wine is unhealthy.", "Because p-values cannot be computed for observational data."], answer: 1, why: "Nobody was assigned to drink or abstain. Moderate drinkers may be wealthier, more sociable or simply healthier, and some abstainers stopped drinking because they were ill. Without randomisation such confounders cannot be ruled out." },
    { q: "A test is planned with 80 % power for a lift of 10 %. The true lift turns out to be 5 %. What is true?", options: ["The test still has 80 % power.", "The power is much lower; the test will probably miss the effect.", "The power is higher.", "The test cannot be analysed."], answer: 1, why: "Power depends on the true effect. The sample size needed grows with one over the effect squared, so half the effect needs four times the data. With the planned sample the power for a 5 % lift is only about 30 %." },
    { q: "An analyst compares treatment and control in 40 subgroups and finds 3 with p < 0.05. What is the most sensible reading?", options: ["The treatment works in exactly those 3 subgroups.", "About 2 false alarms are expected among 40 tests even with no effect anywhere, so 3 is unremarkable.", "The treatment works everywhere.", "The data are faulty."], answer: 1, why: "5 % of 40 is 2. Three significant results out of 40 are what pure chance typically delivers. Without correction for multiple testing they are leads at best." },
    { q: "A team checks an A/B test daily and stops the first time p < 0.05. Compared with a single look at the end, the chance of a false positive is …", options: ["the same, 5 %", "lower", "much higher", "zero"], answer: 2, why: "Each look gives noise another chance to cross the threshold, and stopping locks in the lucky moment. With daily looks over two weeks the false-positive rate is around 20 %, not 5 %." },
    { q: "The 20 students with the lowest scores on a first test get tutoring. On the second test their average is clearly higher. What must be ruled out before crediting the tutoring?", options: ["Simpson's paradox", "Regression to the mean", "The central limit theorem", "Multicollinearity"], answer: 1, why: "A very low score is partly lack of skill and partly bad luck on the day. The bad luck does not repeat, so the lowest scorers improve on average even without tutoring. An untutored comparison group of equally low scorers would show how much." }
  ],
  traps: [
    "Reading a difference between self-selected groups as the effect of the treatment.",
    "Comparing totals when the groups are made up differently (Simpson's paradox).",
    "Starting a study without knowing which effect it could detect.",
    "Believing the effect size of a small study that barely reached significance.",
    "Testing many subgroups or outcomes and reporting the significant ones.",
    "Stopping a running test as soon as it looks significant.",
    "Crediting an intervention for the “recovery” of units chosen because they were extreme."
  ],
  terms: [
    ["confounder", "A third variable that influences both the supposed cause and the outcome, and so creates or hides an association between them."],
    ["randomised experiment", "A study in which chance decides which units receive which treatment. Randomisation makes the groups comparable on average in every respect, measured or not."],
    ["observational study", "A study that records what happens without assigning treatments. Groups may differ systematically, so differences in outcome cannot simply be read as effects."],
    ["Simpson's paradox", "A relationship seen in combined data that disappears or reverses within every subgroup, because the subgroups differ in size and in baseline level."],
    ["power analysis", "Working out, before a study, how large it must be to detect an effect of a given size with a given probability."],
    ["minimum detectable effect", "The smallest true effect a study is planned to detect reliably. Short: MDE. Smaller effects need much larger samples."],
    ["winner's curse", "The tendency of effects that pass a significance threshold in small studies to be overestimates."],
    ["multiple testing", "Running many significance tests on the same data set. The chance of at least one false alarm grows quickly with the number of tests."],
    ["Bonferroni correction", "Dividing the significance level by the number of tests, so that the chance of even one false alarm in the whole set stays below the original level."],
    ["false discovery rate", "The expected share of false alarms among all results declared significant. Controlling it (Benjamini–Hochberg) is less strict than Bonferroni and suited to screening."],
    ["regression to the mean", "Units selected because of an extreme measurement tend to be closer to average when measured again, simply because part of the extremeness was chance."]
  ],
  nbnote: "Sections 1 to 9 add the mathematics of power, the Holm and Benjamini–Hochberg procedures, sequential testing, and CUPED, a way to gain power from pre-experiment data.",
  exercises: [
    ["8.1", "Simpson's paradox", "Was there gender bias in Berkeley's graduate admissions? (real data, 1973)", "Higher education"],
    ["8.2", "Power analysis", "How long must the A/B test run?", "Product experimentation"],
    ["8.3", "Multiple testing", "25 segments, 6 “significant” results: how many are real?", "Marketing analytics"],
    ["8.4", "Peeking", "What does “we stop when it's significant” really cost?", "Experimentation platform"],
    ["8.5", "CUPED", "Sharpening an experiment with pre-period data", "Online retail"],
    ["8.6", "Regression to the mean", "Do speed cameras work?", "Road-safety policy"]
  ]
});

SVL.predict("u08-p1", { q: "A campaign has no effect whatsoever. An analyst tests it separately in 25 customer segments at the 5 % level. How likely is at least one “significant” segment?", options: ["5 %", "About 25 %", "About 50 %", "About 72 %"], answer: 3, why: "The chance of no false alarm in 25 independent tests is 0.95 multiplied by itself 25 times, which is 0.28. So with probability 72 % at least one segment looks significant by pure chance." });

SVL.formula("u08-n", {
  title: "Sample size per group for comparing two averages",
  tex: T`\p{n}{n} \;\approx\; \p{c}{16} \cdot \frac{\p{s}{\sigma^{2}}}{\p{d}{\delta^{2}}} \;=\; \frac{\p{c}{16}}{\p{es}{d^{\,2}}} \qquad \text{with} \qquad \p{es}{d} = \frac{\p{d}{\delta}}{\p{s}{\sigma}}`,
  say: "the number needed in each group is about 16 times the variance divided by the square of the smallest difference worth detecting. Equivalently, 16 divided by the square of the effect size d.",
  parts: [
    ["n", "n", "observations per group", "How many are needed in each of the two groups."],
    ["c", "16", "the constant 16", T`It stands for 80 % power and a two-sided 5 % test: \(2 \times (1.96 + 0.84)^2 = 15.7\). For 90 % power use 21.`],
    ["s", T`\sigma^{2}`, "the variance of one measurement", "How noisy single observations are (standard deviation squared). More noise needs more data."],
    ["d", T`\delta`, "the smallest difference worth detecting (“delta”)", "In the unit of the measurement. It is squared in the denominator: halving it quadruples the sample."],
    ["es", "d", "the standardised effect size", "The difference expressed in standard deviations (Cohen's d from week 6)."]
  ],
  example: T`<p>You want to detect a difference of half a standard deviation (\(d = 0.5\)): \(n \approx 16 / 0.25 = 64\) per group. For a small effect of \(d = 0.2\): \(n \approx 16 / 0.04 = 400\) per group.</p>
<p>For shares the same idea applies with \(\sigma^2 = p(1-p)\). Exercise 8.2: lifting a conversion rate from 4.0 % to 4.4 % needs about 39,500 visitors per variant. At 6,000 visitors a day, split in two, that is 13.2 days, so the test should run two full weeks.</p>`,
  why: T`<p>The test notices a difference once it is about 2.8 standard errors large (1.96 to pass the threshold, plus 0.84 so that this happens in 80 % of cases). The standard error of a difference of two averages is \(\sigma\sqrt{2/n}\). Setting \(\delta = 2.8\,\sigma\sqrt{2/n}\) and solving for n gives the formula.</p>`
});
SVL.formula("u08-fwer", {
  title: "The chance of at least one false alarm",
  tex: T`\p{P}{P(\text{at least one false alarm})} \;=\; 1 - \big(1 - \p{a}{\alpha}\big)^{\p{m}{m}}`,
  say: "the probability of at least one false alarm equals one minus the probability of no false alarm in any of the m tests.",
  parts: [
    ["P", T`P(\ldots)`, "the family-wise error rate", "The probability that at least one of the tests rejects wrongly, when in truth nothing is going on in any of them."],
    ["a", T`\alpha`, "the significance level of each test", "Usually 0.05. Then 1 − α = 0.95 is the chance that one test stays quiet."],
    ["m", "m", "the number of independent tests", "The chance that all m stay quiet is 0.95 multiplied by itself m times."]
  ],
  example: T`<p>6 tests: \(1 - 0.95^{6} = 0.26\). 25 tests: \(1 - 0.95^{25} = 0.72\). 100 tests: 0.994.</p>
<p>Bonferroni turns this round: testing each of 25 segments at \(0.05 / 25 = 0.002\) keeps the overall chance of a false alarm below 5 %.</p>`
});

/* ------------------------------------------------------------------ labs */
SVL.lab("u08-simpson", {
  title: "Berkeley admissions, 1973", simulated: "real",
  lead: T`The six largest departments. For each one, the admission rates of women and men. The area of a marker shows how many applied.`,
  controls: [R("mix", "Suppose women had applied to the departments in the same proportions as men", 0, 1, 0.05, 0, { fmt: v => (v === 0 ? "as it really was" : v === 1 ? "same mix as men" : pct(v, 0) + " of the way") })],
  plots: [{ id: "main", height: 300, label: "Admission rates by department and sex, Berkeley 1973" }],
  stats: [["m", "Men admitted overall"], ["w", "Women admitted overall"], ["gap", "Gap (men − women)"], ["dep", "Departments where women's rate is higher"]],
  draw(L) {
    const Bk = SVL.data.berkeley, P = L.P.main, mix = L.s.mix, rm = Bk.men.admitted.map((a, i) => a / Bk.men.applicants[i]), rw = Bk.women.admitted.map((a, i) => a / Bk.women.applicants[i]);
    const tm = S.sum(Bk.men.applicants), tw = S.sum(Bk.women.applicants), wApp = Bk.women.applicants.map((n, i) => (1 - mix) * n + mix * Bk.men.applicants[i] / tm * tw), allM = S.sum(Bk.men.admitted) / tm, allW = S.sum(wApp.map((n, i) => n * rw[i])) / tw;
    P.begin([-0.6, 7.2], [0, 1], { xticks: [0, 1, 2, 3, 4, 5, 6.6], xnames: ["Dept A", "B", "C", "D", "E", "F", "all six"], yfmt: v => pct(v, 0), ylabel: "share of applicants admitted" });
    P.seg(5.8, 0, 5.8, 1, { color: "axis", width: 1 });
    for (let i = 0; i < 6; i++) { P.seg(i, rm[i], i, rw[i], { color: "mute", width: 2 }); }
    P.dots(S.range(6), rm, { color: "blue", r: Bk.men.applicants.map(n => 3 + Math.sqrt(n) / 2.4), alpha: 0.75 }).dots(S.range(6), rw, { color: "orange", shape: "square", r: wApp.map(n => 3 + Math.sqrt(n) / 2.4), alpha: 0.75 });
    P.seg(6.6, allM, 6.6, allW, { color: "mute", width: 2 }).dots([6.6], [allM], { color: "blue", r: 9 }).dots([6.6], [allW], { color: "orange", shape: "square", r: 9 });
    P.text(6.6, allM, pct(allM, 0), { dx: 14, color: "ink", size: 12 }).text(6.6, allW, pct(allW, 0), { dx: 14, color: "ink", size: 12 });
    P.legend([{ label: "men", color: "blue", kind: "circle" }, { label: "women", color: "orange", kind: "square" }, { label: "marker area: number of applicants", color: "mute", kind: "circle" }]);
    P.hover(h => { const i = Math.round(h.x); if (i < 0 || i > 5) return null; return { x: i, title: "Department " + Bk.dept[i], rows: [["men: " + Bk.men.admitted[i] + " of " + Bk.men.applicants[i], pct(rm[i], 0), "blue"], ["women: " + Bk.women.admitted[i] + " of " + Bk.women.applicants[i], pct(rw[i], 0), "orange"]] }; });
    L.set("m", pct(allM)); L.set("w", pct(allW)); L.set("gap", fmt(100 * (allM - allW), 1) + " points"); L.set("dep", rw.filter((v, i) => v > rm[i]).length + " of 6");
    L.say(mix === 0 ? "Overall, men were admitted far more often (right-hand pair). Yet in four of the six departments the women's rate is the higher one, in department A by a wide margin. Look at the marker sizes: most men applied to A and B, which admitted over 60 %; most women applied to C to F, which admitted about a third or fewer." : `If women had spread their applications across departments ${mix === 1 ? "exactly like the men" : "more like the men"}, with each department's admission rates unchanged, their overall rate would have been ${pct(allW, 0)} against the men's ${pct(allM, 0)}. The gap was produced by where people applied, not by how departments treated them.`);
  },
  read: T`<p>One column per department, plus the total on the right. Circles are men, squares are women; the height is the share admitted. A larger marker means more applicants of that sex in that department.</p>`,
  tryit: ["In how many departments is the square above the circle? Now look at the total.", "Where are the large squares, and where the large circles? What do those departments have in common?", "Move the slider to the right and watch the squares change size and the total move."],
  shows: T`<p>A difference in totals can be created entirely by how the groups are distributed over subgroups with different baseline rates. The department is a confounder here: it is related both to sex and to the chance of admission.</p>`
});

SVL.lab("u08-power", {
  title: "How long must the test run?", simulated: false,
  lead: T`Planning the checkout test of exercise 8.2. Set the current conversion rate, the smallest improvement you would act on, and your traffic.`,
  controls: [R("p0", "Current conversion rate", 0.005, 0.3, 0.005, 0.04, { fmt: v => pct(v, 1) }), R("rel", "Smallest relative lift worth detecting", 0.02, 0.5, 0.01, 0.1, { fmt: v => "+" + pct(v, 0) }), O("pw", "Power", [[0.8, "80 %"], [0.9, "90 %"]], 0.8, { seg: true }), R("lt", "Visitors per day (both variants together)", 2, 5.5, 0.05, 3.78, { fmt: v => fmt(Math.round(Math.pow(10, v) / 10) * 10, 0) })],
  plots: [{ id: "main", height: 270, label: "Required visitors per variant as a function of the smallest relative lift to detect" }],
  stats: [["n", "Visitors needed per variant"], ["days", "Days the test must run"], ["abs", "Lift in percentage points"], ["rule", T`Rule of thumb \(16\,p(1-p)/\delta^2\)`]],
  draw(L) {
    const { p0, rel, pw } = L.s, traffic = Math.round(Math.pow(10, L.s.lt) / 10) * 10, need = r => S.nTwoProportions(p0, p0 * (1 + r), pw, 0.05), n = need(rel), P = L.P.main, rs = S.linspace(0.02, 0.5, 120);
    P.begin([0.02, 0.5], [Math.max(10, need(0.5) * 0.7), need(0.02) * 1.3], { ylog: true, xlabel: "smallest relative lift worth detecting", xfmt: v => "+" + pct(v, 0), ylabel: "visitors per variant", yfmt: v => (v >= 1e6 ? v / 1e6 + "M" : v >= 1000 ? v / 1000 + "K" : String(v)) });
    P.line(rs, rs.map(need), { color: "blue" }).dots([rel], [n], { color: "blue", r: 6 }).hline(traffic * 7 / 2, { color: "ink2", label: "one week of traffic per variant" });
    P.hover(h => { const r = S.clamp(h.x, 0.02, 0.5); return { x: r, pts: [[r, need(r), "blue"]], title: "lift of +" + pct(r, 0), rows: [["visitors per variant", fmt(need(r), 0), "blue"], ["days", fmt(Math.ceil(2 * need(r) / traffic), 0)]] }; });
    const days = 2 * n / traffic, d = p0 * rel;
    L.set("n", fmt(Math.ceil(n), 0)); L.set("days", fmt(Math.ceil(days), 0)); L.set("abs", fmt(100 * d, 2) + " points"); L.set("rule", fmt(16 * p0 * (1 - p0) / (d * d), 0));
    L.say(`To detect a lift from ${pct(p0, 1)} to ${pct(p0 * (1 + rel), 2)} with ${pct(pw, 0)} power you need about <b>${fmt(Math.ceil(n / 100) * 100, 0)} visitors per variant</b>. At ${fmt(traffic, 0)} visitors a day that takes <b>${fmt(Math.ceil(days), 0)} days</b>` + (days > 60 ? ". That is too long to be practical: either accept that only larger improvements can be detected, or find a less noisy measure." : days < 7 ? ". Run it for at least one full week anyway, so that weekdays and weekends are both covered." : ", best rounded up to full weeks."));
  },
  read: T`<p>Left to right: the smallest improvement you want to be able to detect. Height (logarithmic): the visitors each variant needs. The dot is your current plan; the dashed line is what one week of traffic delivers.</p>`,
  tryit: ["The exercise: 4 % conversion, +10 % lift, 6,000 visitors a day. How many days?", "Halve the lift to +5 %. By what factor does the sample grow?", "Which lift could you detect in one week? Move the dot down to the dashed line."],
  shows: T`<p>The required sample grows with one over the square of the effect. Small improvements on rare events need enormous samples, and the calculation should come before the test, not after.</p>`
});

SVL.lab("u08-curse", {
  title: "The winner's curse",
  lead: T`3,000 studies of the same true effect. Each bar counts the studies that estimated an effect of that size. The significant ones are highlighted.`,
  controls: [R("d", "True effect (in standard deviations)", 0, 0.8, 0.05, 0.2, { sim: true }), R("n", "People per group", 10, 400, 10, 30, { sim: true }), B("again", "3,000 new studies", { again: true })],
  plots: [{ id: "main", height: 270, label: "Histogram of estimated effects from 3000 simulated studies with significant results highlighted" }],
  stats: [["pw", "Studies that are significant"], ["all", "Average estimate, all studies"], ["sig", "Average estimate, significant and positive"], ["ex", "Exaggeration"]],
  sim(L) { const { d, n } = L.s, r = L.rng, se = Math.sqrt(2 / n), df = 2 * n - 2, tc = D.t.q(0.975, df), out = []; for (let i = 0; i < 3000; i++) { const est = d + se * r.norm(), s = Math.sqrt(r.chisq(df) / df); out.push([est, Math.abs(est / (se * s)) > tc]); } L.data = out; },
  draw(L) {
    const d = L.data, tr = L.s.d, P = L.P.main, se = Math.sqrt(2 / L.s.n), lo = Math.min(-0.6, tr - 4 * se), hi = Math.max(1.2, tr + 4 * se), nb = 60, w = (hi - lo) / nb, cs = new Array(nb).fill(0), cn = new Array(nb).fill(0);
    d.forEach(([e, sg]) => { const b = Math.floor((e - lo) / w); if (b >= 0 && b < nb) (sg ? cs : cn)[b]++; });
    const mids = S.range(nb, i => lo + (i + 0.5) * w);
    P.begin([lo, hi], [0, Math.max(...cs.map((v, i) => v + cn[i])) * 1.15], { xlabel: "estimated effect (in standard deviations)", ylabel: "studies" });
    P.bars(mids, cs.map((v, i) => v + cn[i]), { w, color: "blue", alpha: 0.45, radius: 2 }).bars(mids, cs, { w, color: "red", alpha: 0.9, radius: 2 });
    const sig = d.filter(x => x[1] && x[0] > 0).map(x => x[0]), mAll = S.mean(d.map(x => x[0])), mSig = sig.length ? S.mean(sig) : NaN;
    P.vline(tr, { dash: false, color: "ink", label: "truth " + fmt(tr, 2) }); if (sig.length > 5) P.vline(mSig, { color: "red", label: "average of the significant ones", dy: 20 });
    P.legend([{ label: "not significant", color: "blue", kind: "area" }, { label: "significant (p < 0.05)", color: "red", kind: "rect" }]);
    L.set("pw", pct(d.filter(x => x[1]).length / d.length)); L.set("all", fmt(mAll, 2)); L.set("sig", sig.length ? fmt(mSig, 2) : "–"); L.set("ex", tr > 0 && sig.length > 5 ? "× " + fmt(mSig / tr, 1) : "–");
    L.say(tr === 0 ? "There is no effect, so every red bar is a false alarm, and each of them reports an effect of at least ±" + fmt(1.96 * se, 2) + " standard deviations." : `Averaged over all studies the estimate is ${fmt(mAll, 2)}, right on the truth. ${tr < 1.96 * se ? "But only" : "Of the studies,"} ${pct(d.filter(x => x[1]).length / d.length, 0)} ${tr < 1.96 * se ? "of the studies " : ""}are significant, and those report ${fmt(mSig, 2)} on average: <b>${fmt(mSig / tr, 1)} times the true effect</b>. ` + (tr < 1.96 * se ? `A study this size can only reach significance with an estimate above about ${fmt(1.96 * se, 2)}, so reaching it requires an overestimate.` : `The threshold for significance, about ${fmt(1.96 * se, 2)}, lies below the true effect. Most studies pass it without any luck, and little or no exaggeration is left.`));
  },
  read: T`<p>The whole pile is what the 3,000 studies estimated. The red part is the studies that reached significance. The solid line is the truth; the dashed line is the average of the red studies with a positive estimate.</p>`,
  tryit: ["True effect 0.2 with 30 per group: how strongly do the significant studies exaggerate?", "Raise the group size until the exaggeration falls below 1.2. What is the power then?", "Set the true effect to 0. What do the “findings” look like?"],
  shows: T`<p>Significance acts as a filter that lets through only large estimates. When power is low, what passes the filter is systematically too big. A surprising effect from a small study should be expected to shrink when repeated.</p>`
});

SVL.lab("u08-multi", {
  title: "Many tests, some real effects",
  lead: T`An e-mail campaign is tested in 25 customer segments (exercise 8.3). It truly works in a few of them. The chart shows all 25 p-values, smallest first, against three rules for calling a result significant.`,
  controls: [R("k", "Segments where the campaign truly works", 0, 12, 1, 3, { sim: true }), R("z", "Strength of the true effects", 1, 5, 0.25, 3, { sim: true, fmt: v => (v < 2 ? "weak" : v < 3.5 ? "moderate" : "strong") }), B("again", "Run the campaign again", { again: true })],
  plots: [{ id: "main", height: 300, label: "Sorted p-values of 25 tests with naive, Bonferroni and Benjamini-Hochberg thresholds" }],
  stats: [["naive", "p < 0.05: found / false alarms"], ["bonf", "Bonferroni: found / false alarms"], ["bh", "Benjamini–Hochberg: found / false alarms"]],
  sim(L) { const r = L.rng, m = 25; L.data = S.range(m, i => { const real = i < L.s.k, z = r.norm(real ? L.s.z : 0, 1); return { real, p: 2 * D.norm.sf(Math.abs(z)) }; }).sort((a, b) => a.p - b.p); },
  draw(L) {
    const d = L.data, m = d.length, P = L.P.main, xs = S.range(m, i => i + 1);
    let kb = 0; d.forEach((t, i) => { if (t.p <= 0.05 * (i + 1) / m) kb = i + 1; });
    P.begin([0.3, m + 0.7], [1e-5, 1], { ylog: true, xlabel: "tests, sorted from smallest to largest p-value", ylabel: "p-value", yfmt: v => (v >= 0.01 ? String(v) : v.toExponential(0).replace("e-", "e−")), xn: 6 });
    P.hline(0.05, { color: "ink", label: "naive: 0.05" }).hline(0.05 / m, { color: "ink2", label: "Bonferroni: 0.05 / 25 = 0.002" }).line(xs, xs.map(i => 0.05 * i / m), { color: "aqua", dash: [6, 3] });
    P.dots(xs.filter((_, i) => !d[i].real), d.filter(t => !t.real).map(t => Math.max(t.p, 1.2e-5)), { color: "blue", r: 5 }).dots(xs.filter((_, i) => d[i].real), d.filter(t => t.real).map(t => Math.max(t.p, 1.2e-5)), { color: "orange", shape: "square", r: 5.5 });
    P.legend([{ label: "segment with no true effect", color: "blue", kind: "circle" }, { label: "segment with a true effect", color: "orange", kind: "square" }, { label: "Benjamini–Hochberg line", color: "aqua", kind: "dash" }]);
    const cnt = f => { const hit = d.filter(f); return hit.filter(t => t.real).length + " / " + hit.filter(t => !t.real).length; };
    L.set("naive", cnt(t => t.p <= 0.05)); L.set("bonf", cnt(t => t.p <= 0.05 / m)); L.set("bh", cnt((t, i) => i < kb));
    const fa = d.filter(t => t.p <= 0.05 && !t.real).length, tot = d.filter(t => t.p <= 0.05).length;
    L.say(`The naive rule announces ${tot} significant segment${tot === 1 ? "" : "s"}; ${fa} of them ${fa === 1 ? "is a false alarm" : "are false alarms"} (blue dots below the top line). ` + (L.s.k === 0 ? "Since the campaign works nowhere in this run, every announcement is false." : "Bonferroni demands p below 0.002: it rarely raises a false alarm but misses weaker true effects. Benjamini–Hochberg declares significant every point up to the last one that lies below the sloping line: more finds than Bonferroni, at the price of an occasional false one."));
  },
  read: T`<p>Each marker is one segment's test; lower means a smaller p-value (logarithmic scale). Squares are segments where the campaign truly works. Markers below a line are declared significant by that rule; for the sloping line, everything left of the last marker below it counts.</p>`,
  tryit: ["Set the true effects to 0 and run the campaign ten times. How often does the naive rule “find” something?", "With 3 moderate true effects, compare what each rule finds and how many false alarms it raises, over several runs.", "Make the effects weak. Which rule becomes almost useless?"],
  shows: T`<p>Uncorrected, many tests guarantee false discoveries. Corrections trade false alarms against missed effects; which trade is right depends on what a false claim costs.</p>`
});

SVL.lab("u08-peek", {
  title: "Stopping when it looks good",
  lead: T`Two identical variants: there is nothing to find. Each line follows one test's z statistic from look to look. A test “wins” the moment its line leaves the band.`,
  controls: [R("looks", "Number of looks at the data", 1, 50, 1, 14, { sim: true }), O("rule", "Stopping rule", [["naive", "stop at |z| > 1.96"], ["strict", "stricter band, same at every look"]], "naive", { seg: true }), B("again", "2,000 new tests", { again: true })],
  plots: [{ id: "main", height: 300, label: "Paths of the z statistic over successive looks for simulated A/A tests" }],
  stats: [["fp", "Tests declared significant"], ["one", "With a single look at the end"], ["c", "Band that would restore 5 %"]],
  sim(L) { const K = L.s.looks, r = L.rng, paths = [], mx = []; for (let i = 0; i < 2000; i++) { let s = 0, m = 0; const z = []; for (let k = 1; k <= K; k++) { s += r.norm(); const v = s / Math.sqrt(k); z.push(v); if (Math.abs(v) > m) m = Math.abs(v); } mx.push(m); if (i < 40) paths.push(z); } L.data = { paths, mx, c: S.quantile(mx, 0.95) }; },
  draw(L) {
    const { paths, mx, c } = L.data, K = L.s.looks, P = L.P.main, b = L.s.rule === "naive" ? 1.96 : c, xs = S.range(K, i => i + 1);
    P.begin([0.5, Math.max(K, 2) + 0.5], [-4, 4], { xlabel: "look number (for example: day)", ylabel: "z statistic", xn: 7 });
    P.rect(0.5, -b, K + 0.5, b, { color: "blue", alpha: 0.07 }).hline(b, { color: "ink", label: "declare a winner above " + fmt(b, 2) }).hline(-b, { color: "ink" });
    paths.forEach(z => { const first = z.findIndex(v => Math.abs(v) > b), cut = first < 0 ? K : first + 1; P.line(xs.slice(0, cut), z.slice(0, cut), { color: first < 0 ? "blue" : "red", width: first < 0 ? 1 : 1.8, alpha: first < 0 ? 0.35 : 0.9 }); if (first >= 0) P.dots([first + 1], [z[first]], { color: "red", r: 4 }); });
    P.legend([{ label: "test never left the band", color: "blue" }, { label: "test stopped as “significant”", color: "red" }]);
    const fp = mx.filter(v => v > b).length / mx.length;
    L.set("fp", pct(fp)); L.set("one", "5.0 %"); L.set("c", "|z| > " + fmt(c, 2));
    L.say(L.s.rule === "naive" ? (K === 1 ? "With a single look, 5 % of tests cross the line: the false-alarm rate you signed up for." : `With ${K} looks, <b>${pct(fp, 0)}</b> of these tests of nothing are stopped as “significant”, instead of 5 %. Each stopped test reports a real-looking effect, because it was stopped at its most extreme moment.`) : `With the band widened to ±${fmt(c, 2)}, only ${pct(fp, 0)} of tests ever cross it, however often you look. The price: a real effect must now be considerably stronger, or the test larger, to be declared a winner.`);
  },
  read: T`<p>Left to right: successive looks at a growing data set. Each thin line is one test; 40 of the 2,000 are drawn. Inside the shaded band a test counts as “not significant”. A red line ends at the look where it first left the band.</p>`,
  tryit: ["Start with 1 look, then 5, 14, 50. Watch the first readout.", "Switch to the stricter band. How wide must it be for 14 looks?", "Look at where the red lines end. Early or late? What does an early stop do to the estimated effect?"],
  shows: T`<p>A test statistic wanders. Given enough looks it will cross any fixed line sooner or later. Either look once, or pay for the right to look often with a stricter threshold.</p>`
});

SVL.lab("u08-rtm", {
  title: "The cameras that did nothing",
  lead: T`2,000 road sites (exercise 8.6). Each has its own unchanging accident risk; the yearly accident count scatters around it by chance. After year 1, cameras go up at the sites with the most accidents. In this simulation the cameras have <b>no effect at all</b>.`,
  controls: [R("top", "Sites that get a camera", 20, 500, 10, 100, { sim: false }), R("het", "How much the sites truly differ in risk", 0, 2, 0.1, 0.6, { sim: true, fmt: v => (v === 0 ? "not at all" : v < 0.5 ? "a little" : v < 1.2 ? "clearly" : "a lot") }), B("again", "Two new years", { again: true })],
  plots: [{ id: "main", height: 300, label: "Accidents in year 1 against accidents in year 2 for 2000 road sites, camera sites highlighted" }],
  stats: [["y1", "Camera sites, year 1 average"], ["y2", "Camera sites, year 2 average"], ["drop", "Apparent reduction"], ["all", "All sites, year 1 → year 2"]],
  sim(L) { const r = L.rng, h = L.s.het, lam = S.range(2000, () => (h === 0 ? 4 : r.gamma(1 / (h * h), 4 * h * h))); L.data = { y1: lam.map(l => r.pois(l)), y2: lam.map(l => r.pois(l)) }; },
  draw(L) {
    const { y1, y2 } = L.data, P = L.P.main, k = L.s.top, ord = S.range(2000).sort((a, b) => y1[b] - y1[a]), sel = new Uint8Array(2000); ord.slice(0, k).forEach(i => { sel[i] = 1; });
    const mx = Math.min(30, Math.max(...y1, ...y2) + 1), cut = y1[ord[k - 1]], jit = i => ((i * 37) % 11 - 5) * 0.035;
    P.begin([-0.7, mx], [-0.7, mx], { xlabel: "accidents in year 1", ylabel: "accidents in year 2", xgrid: true });
    P.line([0, mx], [0, mx], { color: "ink2", width: 1.2, dash: [4, 4] });
    const rest = S.range(2000).filter(i => !sel[i]), cam = S.range(2000).filter(i => sel[i]);
    P.dots(rest.map(i => y1[i] + jit(i)), rest.map(i => y2[i] + jit(i * 7)), { color: "blue", r: 2, alpha: 0.35, ring: false }).dots(cam.map(i => y1[i] + jit(i)), cam.map(i => y2[i] + jit(i * 7)), { color: "orange", r: 3, shape: "square", alpha: 0.8, ring: false });
    const m1 = S.mean(cam.map(i => y1[i])), m2 = S.mean(cam.map(i => y2[i]));
    P.dots([m1], [m2], { color: "ink", r: 7, shape: "diamond" }).text(m1, m2, "average of the camera sites", { dx: 12, color: "ink", size: 12 });
    P.legend([{ label: "site without camera", color: "blue", kind: "dot" }, { label: "camera site (top " + k + " in year 1)", color: "orange", kind: "square" }, { label: "same count in both years", color: "ink2", kind: "dash" }]);
    L.set("y1", fmt(m1, 2)); L.set("y2", fmt(m2, 2)); L.set("drop", "−" + pct(1 - m2 / m1, 0)); L.set("all", fmt(S.mean(y1), 2) + " → " + fmt(S.mean(y2), 2));
    L.say(`The ${k} camera sites averaged ${fmt(m1, 1)} accidents in year 1 and ${fmt(m2, 1)} in year 2: an apparent <b>reduction of ${pct(1 - m2 / m1, 0)}</b>, with cameras that do nothing. Across all 2,000 sites nothing changed. The camera sites were chosen for a high count in year 1 (${cut} or more), and a high count is part true risk, part bad luck. ` + (L.s.het === 0 ? "Here the sites do not differ at all, so the high counts were pure luck and the camera sites fall all the way back to the overall average." : "Only the true-risk part carries over to year 2."));
  },
  read: T`<p>Each dot is one site: its accidents in year 1 across, in year 2 up. On the dashed line both years are equal. Orange squares are the sites selected for cameras. The black diamond is their average.</p>`,
  tryit: ["Is the black diamond on, above or below the dashed line? What would a real camera effect add to this?", "Select only the worst 20 sites. Does the apparent reduction grow or shrink?", "Set the true differences between sites to “not at all”, then to “a lot”. When is regression to the mean strongest?"],
  shows: T`<p>Selecting on an extreme value guarantees an apparent improvement afterwards. The more the measurement is driven by chance rather than by stable differences, the larger the illusion. Only an equally selected control group can separate it from a real effect.</p>`
});
})();
